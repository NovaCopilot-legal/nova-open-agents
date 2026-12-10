---
title: NovaCopilot Scope Demo
emoji: 🧭
colorFrom: blue
colorTo: green
sdk: gradio
app_file: app.py
license: apache-2.0
short_description: smolagents + NovaCopilot scope_compliance_solution
tags: [mcp, smolagents, compliance, ai-act, gdpr, dora, x402]
---

# NovaCopilot Scope Demo (smolagents)

Thin demo over NovaCopilot's open, deterministic MCP server: `https://legal.exploreworldai.com/api/public/mcp-open`.
Describe a need and the free `scope_compliance_solution` tool returns an ordered call chain, the exact cost and open gaps. Nothing is bought and nothing is stored in this Space.

```python
from smolagents import ToolCollection, CodeAgent, InferenceClientModel
with ToolCollection.from_mcp({"url": "https://legal.exploreworldai.com/api/public/mcp-open", "transport": "streamable-http"}, trust_remote_code=True) as tools:
    CodeAgent(tools=[*tools.tools], model=InferenceClientModel()).run("Call scope_compliance_solution for AI recruitment screening in Germany")
```

One-line repo setup: `npx @novacopilot/init`. Docs: https://legal.exploreworldai.com/en/developers/mcp

Source: NovaCopilot. Not legal advice. Valkiv Ventures AB, Stockholm.
