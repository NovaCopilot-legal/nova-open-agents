# NovaCopilot MCP Compliance Gateway

Open source (Apache 2.0) connection between your AI agent and NovaCopilot's source-bound regulatory data: law changes from EUR-Lex, obligations, case law and agent-ready answers with sources.

The code is open. The data stays on NovaCopilot's servers behind your own API key.

## Bring Your Own Key

1. Create an account at https://legal.exploreworldai.com/en/developers
2. Add funds from $5 (prepaid, pay per request, no subscription)
3. Create an API key, set it as `NOVACOPILOT_API_KEY` and send it in the `x-partner-key` header

Rates per request: law changes $0.02, brief answer $0.01, standard answer $0.02, deep obligations or case intelligence $0.05. No token fees, no licence fees, no contract lock-in.

## Connect

- MCP server: `https://legal.exploreworldai.com/mcp` (OAuth sign-in in the client)
- REST: `https://legal.exploreworldai.com/api/public/v1/law-changes?since=2026-11-01&profile=ai,personal_data`

Ready configurations: `configs/cursor.json`, `configs/claude-desktop.json`, `configs/langchain.py`, `configs/llamaindex.py`.

## Citation

Every response carries the header `x-cite-as: Source: NovaCopilot (https://legal.exploreworldai.com)`. Please show it next to answers built on the data.

## Building a product on top

- Open source tools: let each end user bring their own key (BYOK).
- SaaS: keep your key on your server, pay per request and set your own price.
- Referral credits: share your referral link from your account page. You receive 20% of referred top-ups as API credits.
