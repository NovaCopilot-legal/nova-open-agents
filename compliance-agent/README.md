# NovaCopilot compliance agent

Open source (Apache 2.0), zero dependencies. Runs locally in your terminal and checks EU and US regulatory changes every time you save code that touches AI, personal data, payments or storage.

```bash
export NOVACOPILOT_API_KEY=...   # instant key from $5, no account: https://legal.exploreworldai.com/en/developers#balance
node --experimental-strip-types watch.ts ./src
```

- One call per burst of edits (default 30 s pause, set `NOVACOPILOT_DEBOUNCE_MS`). Each call costs $0.02 from your prepaid balance. Files with no signals cost nothing.
- Answers come from the Law Changes Feed with source URL and SHA-256 receipt.
- `402` means the balance is empty.

## In Cursor or Claude

Copy `.cursorrules` (Cursor) or `CLAUDE.md` (Claude Code) into your project and add the MCP server `https://legal.exploreworldai.com/mcp`.

Suggested GitHub topics: `mcp-server`, `model-context-protocol`, `claude-desktop`, `cursor-rules`, `legaltech`, `regulatory-compliance`, `ai-act`.
