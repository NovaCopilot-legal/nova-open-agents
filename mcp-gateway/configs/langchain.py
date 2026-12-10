# LangChain: NovaCopilot law changes as a tool (Bring Your Own Key).
import os, requests
from langchain_core.tools import tool

BASE = "https://legal.exploreworldai.com/api/public/v1"

@tool
def novacopilot_law_changes(since: str, profile: str = "ai,personal_data") -> dict:
    """EU law changes since a date (YYYY-MM-DD) for profile tags, with EUR-Lex sources. Source: NovaCopilot."""
    r = requests.get(f"{BASE}/law-changes", params={"since": since, "profile": profile},
                     headers={"x-partner-key": os.environ["NOVACOPILOT_API_KEY"]}, timeout=20)
    r.raise_for_status()
    return {"data": r.json(), "cite_as": r.headers.get("x-cite-as")}
