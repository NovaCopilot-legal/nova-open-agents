"""
Two-step ExploreWorldAI -> NovaCopilot Legal example (Python 3, stdlib only).

Step 1: Fetch free Eurostat data and inspect its SHA-256 trust receipt on exploreworldai.com.
Step 2: Escalate to legal.exploreworldai.com MCP (mcp-open) to search legal sources
        and inspect the trial-key / prepaid upgrade path (optional LEGAL_API_KEY).
"""
import json
import os
import urllib.request

MAIN_DATA_URL = "https://exploreworldai.com/data/v1/bulk/population.json"
TRUST_HASHES_URL = "https://exploreworldai.com/api/v1/trust-hashes.json"
LEGAL_MCP_URL = "https://legal.exploreworldai.com/api/public/mcp-open"


def get_json(url: str) -> dict:
    req = urllib.request.Request(url, headers={"User-Agent": "NovaOpenAgent/1.0"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def call_legal_mcp(tool_name: str, arguments: dict) -> dict:
    payload = json.dumps({
        "jsonrpc": "2.0",
        "id": 1,
        "method": "tools/call",
        "params": {"name": tool_name, "arguments": arguments},
    }).encode("utf-8")
    headers = {
        "Content-Type": "application/json",
        "Accept": "application/json, text/event-stream",
        "User-Agent": "NovaOpenAgent/1.0",
    }
    api_key = os.environ.get("LEGAL_API_KEY")
    if api_key:
        headers["Authorization"] = f"Bearer {api_key}"
    req = urllib.request.Request(LEGAL_MCP_URL, data=payload, headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=20) as resp:
        raw = resp.read().decode("utf-8")
    for line in raw.splitlines():
        if line.startswith("data: "):
            return json.loads(line[6:])
    return json.loads(raw)


def main() -> None:
    print("Step 1: Fetching free Eurostat population series from exploreworldai.com ...")
    pop = get_json(MAIN_DATA_URL)
    es_rows = [r for r in pop.get("observations", []) if r.get("region_code") == "ES"]
    latest_es = sorted(es_rows, key=lambda r: r.get("period_key", ""), reverse=True)[0]
    trust = latest_es.get("trust", {})
    print(f"  Spain ({latest_es['period_key']}): {latest_es['value']:,} (Eurostat {latest_es.get('eurostat_code')})")
    print(f"  Receipt: sha256={trust.get('sha256')} verified_at={trust.get('verified_at')}")

    hashes = get_json(TRUST_HASHES_URL)
    print(f"  Trust hashes loaded: {len(hashes.get('by_prefix', {}))} hash prefixes")

    print("\nStep 2: Escalating to legal.exploreworldai.com MCP (search_legal_sources) ...")
    mcp_res = call_legal_mcp("search_legal_sources", {"query": "GDPR"})
    parsed = json.loads(mcp_res["result"]["content"][0]["text"])
    print(f"  Matched legal sources: {parsed.get('total')}")
    for item in parsed.get("items", [])[:2]:
        print(f"  - {item['identifier']}: {item['title']} ({item['sourceUrl']})")
    upgrade = parsed.get("upgrade", {})
    if upgrade:
        print(f"  Next step (trial/prepaid): {upgrade.get('trial')} -> {upgrade.get('developers_url')}")


if __name__ == "__main__":
    main()
