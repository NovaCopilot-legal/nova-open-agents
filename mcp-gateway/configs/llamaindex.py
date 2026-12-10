# LlamaIndex: NovaCopilot law changes as a FunctionTool (Bring Your Own Key).
import os, requests
from llama_index.core.tools import FunctionTool

def law_changes(since: str, profile: str = "ai,personal_data") -> dict:
    """EU law changes since a date (YYYY-MM-DD) with EUR-Lex sources. Source: NovaCopilot."""
    r = requests.get("https://legal.exploreworldai.com/api/public/v1/law-changes",
                     params={"since": since, "profile": profile},
                     headers={"x-partner-key": os.environ["NOVACOPILOT_API_KEY"]}, timeout=20)
    r.raise_for_status()
    return {"data": r.json(), "cite_as": r.headers.get("x-cite-as")}

novacopilot_tool = FunctionTool.from_defaults(fn=law_changes)
