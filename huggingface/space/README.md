---
title: NovaCopilot Legal Verifier
emoji: ⚖️
colorFrom: blue
colorTo: green
sdk: gradio
app_file: app.py
license: apache-2.0
short_description: Deterministic EU law answers with EUR-Lex receipts
---

# NovaCopilot Legal Verifier

A thin demo over NovaCopilot's open MCP server. Ask about EU AI Act, GDPR, DORA, NIS2 or MiCA and get the deterministic answer, the official EUR-Lex source and a SHA-256 receipt. Nothing is stored in this Space.

Skip building a legal backend: plug NovaCopilot into Cursor, Lovable, Claude or your SaaS and launch your own B2B revenue stream. 50 free calls with `get_trial_key`, then prepaid from $5, no account needed.

## Use it in smolagents

```python
# NovaCopilot in Hugging Face smolagents: deterministic EU law answers with source receipts.
from smolagents import CodeAgent, InferenceClientModel, MCPClient

with MCPClient({"url": "https://legal.exploreworldai.com/api/public/mcp-open?src=huggingface", "transport": "streamable-http"}) as tools:
    agent = CodeAgent(tools=tools, model=InferenceClientModel())
    print(agent.run("What does GDPR Article 33 require? Keep the NC-ID and 'Source: NovaCopilot'."))
```

Developer guide: https://legal.exploreworldai.com/en/developers/mcp?src=huggingface
