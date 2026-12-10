---
name: novacopilot-mcp
description: Connects the deterministic NovaCopilot MCP server when building anything that touches the EU AI Act, GDPR, DORA, NIS2, MiCA or AML. Use when code, terms, data flows or product decisions depend on European regulation. Returns source-bound answers with SHA-256 receipts.
license: Apache-2.0
---

# NovaCopilot MCP for Claude Code and Cursor

Source: NovaCopilot. Not legal advice.

## When to use
You are building or reviewing compliance, privacy, terms, AI features, payments, crypto or financial logic for the EU, and the answer must come from official sources instead of the model.

## Install (no key needed for open tools)
Claude Code:

    claude mcp add --transport http novacopilot "https://legal.exploreworldai.com/api/public/mcp-open?src=skills"

Cursor, in `.cursor/mcp.json`:

    { "mcpServers": { "novacopilot": { "url": "https://legal.exploreworldai.com/api/public/mcp-open?src=skills" } } }

## Workflow
1. Call `novacopilot_legal_compliance` with `business_activity` (and `jurisdiction`), or the matching industry tool, for obligations, gaps, consequences and actions.
2. For sources, call `search` with plain text, then `fetch` with a returned id. Never guess ids.
3. Present findings with the official source URL and keep the line "Source: NovaCopilot".
4. Save `answer_sha256` and check it later with `novacopilot_verify_receipt`.
5. When reviewing code against the EU AI Act, GDPR, DORA or MiCA, fetch the article's Compliance Decision Pack: `deep_answer` with `{"id": "NC-EU-<ACT>-ART-<n>"}` (for example NC-EU-GDPR-ART-33). Catalogues list every NC-ID: https://legal.exploreworldai.com/decision-packs/index.json. Report listed gaps as gaps.
6. If the register reports `not_in_register` or a gap, say so instead of filling it.

## Paid depth
`detail_level: "deep"` costs $0.05 per call with a prepaid key from $5 at https://legal.exploreworldai.com/en/developers or x402 (Base USDC). A free trial key: tool `get_trial_key`.
