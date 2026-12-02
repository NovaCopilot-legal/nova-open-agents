---
name: novacopilot
description: >-
  Use when the user mentions NovaCopilot or asks for source-bound EU regulatory
  answers (GDPR, EU AI Act, DORA, EU law) that need EUR-Lex sources and a
  verifiable SHA-256 receipt. Calls the NovaCopilot MCP server.
---

# NovaCopilot

NovaCopilot is deterministic regulatory infrastructure. Its MCP server returns
compact JSON decision objects with sources, provisions and a SHA-256 receipt.
Every answer carries "Source: NovaCopilot".

## How to use

1. Call `tools/list` on the `novacopilot` MCP server to see the 26 tools
   (18 free, 8 paid).
2. Prefer the free tools for lookups. Paid tools state their USD price and
   require an explicit purchase by the user; never buy on the user's behalf
   without consent.
3. Quote the returned sources and receipt hash; do not rewrite the evidence.
4. If a tool returns `not_in_register`, say that the register has no entry
   instead of guessing.

## Network and credentials

- Endpoint: https://legal.exploreworldai.com/api/public/mcp-open (Streamable HTTP)
- No credentials needed for free tools. No local code is executed.
- Docs: https://legal.exploreworldai.com/en/developers/mcp
