"""En begränsad bevakningsrunda. Kontrollpunkt sparas först efter kundens kvittens."""
import argparse
import json
import os
import tempfile
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

BASE = "https://legal.exploreworldai.com"


def request_page(url, etag=None):
    headers = {"User-Agent": "NovaOpenAgent", "Accept": "application/json"}
    if etag:
        headers["If-None-Match"] = etag
    try:
        with urlopen(Request(url, headers=headers), timeout=20) as response:
            return response.status, dict(response.headers), json.load(response)
    except HTTPError as error:
        if error.code == 304:
            return 304, dict(error.headers), None
        raise RuntimeError(f"Bevakningen pausad: HTTP {error.code}, Retry-After {error.headers.get('Retry-After', 'okänd')}") from error


def sync_once(state, on_page, save_state, fetch=request_page, max_pages=10):
    """Kunden äger lagring/kvittens. Endast det befintliga USA-riskflödet anropas."""
    current = dict(state)
    seen = set()
    pages = 0
    while pages < max_pages:
        since = current.get("since")
        if not isinstance(since, str) or not since:
            raise ValueError("Ange en uttrycklig ISO-starttid i since")
        url = BASE + "/api/public/v1/risk-changes?" + urlencode({"since": since, "limit": 20})
        etag = current.get("etag") if current.get("etag_url") == url else None
        status, headers, body = fetch(url, etag)
        if status == 304:
            return {"pages": pages, "state": current, "unchanged": True}
        if status != 200 or not isinstance(body, dict):
            raise RuntimeError("Inget färdigt JSON-svar; kontrollpunkten är oförändrad")
        if body.get("stale") or body.get("status") in ("preparing", "pending", "not_in_register") or any(k.lower() == "warning" and v.startswith("110") for k, v in headers.items()):
            raise RuntimeError("Tillfälligt eller äldre svar; kontrollpunkten är oförändrad")
        items = body.get("items")
        next_since = body.get("next_since")
        more = body.get("more")
        if body.get("kind") != "risk_changes" or body.get("jurisdiction") != "US" or not isinstance(items, list) or not isinstance(next_since, str) or not next_since or not isinstance(more, bool):
            raise ValueError("Ofullständigt flödessvar; kontrollpunkten är oförändrad")
        if more and (next_since == since or next_since in seen):
            raise ValueError("Markören går inte framåt; ingen sida kvitterad")
        # Spara hela svaret i kundens system före kontrollpunkten; gör kvittensen idempotent.
        on_page(body)
        new_state = {"since": next_since, "etag_url": url}
        response_etag = next((v for k, v in headers.items() if k.lower() == "etag"), None)
        if response_etag:
            new_state["etag"] = response_etag
        save_state(new_state)
        current = new_state
        seen.add(next_since)
        pages += 1
        if not more:
            return {"pages": pages, "state": current, "unchanged": False}
    raise RuntimeError("Sidgränsen nådd; återuppta från den senast kvitterade kontrollpunkten")


def atomic_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, temp = tempfile.mkstemp(dir=path.parent)
    try:
        with os.fdopen(fd, "w") as handle:
            json.dump(data, handle, ensure_ascii=False)
            handle.flush()
            os.fsync(handle.fileno())
        os.replace(temp, path)
    finally:
        if os.path.exists(temp):
            os.unlink(temp)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="En riskbevakningsrunda utan nya tjänster eller schemaläggning")
    parser.add_argument("--since", required=True, help="Uttrycklig ISO-starttid, används vid första körningen")
    parser.add_argument("--output", required=True, type=Path, help="Kundens lokala katalog för svar och kontrollpunkt")
    args = parser.parse_args()
    checkpoint = args.output / "checkpoint.json"
    initial = json.loads(checkpoint.read_text()) if checkpoint.exists() else {"since": args.since}

    def acknowledge(body):
        # Samma version ersätter samma fil: omstart efter avbrott dubbelräknar inte svaret.
        import hashlib
        page_identity = {k: body[k] for k in ("since", "next_since", "items") if k in body}
        fingerprint = hashlib.sha256(json.dumps(page_identity, sort_keys=True, ensure_ascii=False).encode()).hexdigest()
        atomic_json(args.output / "responses" / (fingerprint + ".json"), body)

    result = sync_once(initial, acknowledge, lambda state: atomic_json(checkpoint, state))
    print(json.dumps({"pages": result["pages"], "unchanged": result["unchanged"]}))