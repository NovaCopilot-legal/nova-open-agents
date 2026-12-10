---
license: apache-2.0
pretty_name: NovaCopilot Scope Demo (smolagents + MCP)
tags: [mcp, smolagents, compliance, ai-act, gdpr, dora, x402, agents]
task_categories: [question-answering]
language: [en]
size_categories: [n<1K]
configs:
- config_name: default
  data_files: sample.json
---

# NovaCopilot Scope Demo (smolagents + MCP)

A ready demo that connects a **smolagents** agent to NovaCopilot's open, deterministic MCP server and calls the free `scope_compliance_solution` tool. It returns an ordered call chain, the exact cost and open gaps for a compliance need, without buying anything.

- MCP server: `https://legal.exploreworldai.com/api/public/mcp-open` (no key for open tools)
- `demo.py`: run the tool directly in 10 lines
- `app.py` + `requirements.txt`: Gradio UI, drop into your own Space
- `sample.json`: a real response for "AI recruitment screening in Germany, need a receipt"

```python
from smolagents import ToolCollection, CodeAgent, InferenceClientModel
with ToolCollection.from_mcp({"url": "https://legal.exploreworldai.com/api/public/mcp-open", "transport": "streamable-http"}, trust_remote_code=True) as tools:
    CodeAgent(tools=[*tools.tools], model=InferenceClientModel()).run("Call scope_compliance_solution for AI recruitment screening in Germany")
```

Requirements: `smolagents[mcp]`, `mcp>=1.9,<2`, `websockets`. One-line repo setup: `npx @novacopilot/init`. Docs: https://legal.exploreworldai.com/en/developers/mcp

Source: NovaCopilot. Not legal advice. Valkiv Ventures AB, Stockholm.
