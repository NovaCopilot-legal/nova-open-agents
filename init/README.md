# @novacopilot/init

```bash
npx @novacopilot/init            # saas rules (default)
npx @novacopilot/init --rules=crypto   # saas | crypto | finance | industry | aml
```

Adds NovaCopilot's open, deterministic MCP server to `.mcp.json` (Claude Code), `.cursor/mcp.json` and `.vscode/mcp.json`, and writes a NovaCopilot block into `CLAUDE.md`. Existing entries are kept; running again only refreshes the block. No key, no account, no dependencies.

Server: `https://legal.exploreworldai.com/api/public/mcp-open`. First call: `scope_compliance_solution`.

Source: NovaCopilot. Not legal advice. Apache 2.0, Valkiv Ventures AB.
