# Free Open Data -> NovaCopilot Legal MCP Examples

Drop these two files into `examples/` in `https://github.com/NovaCopilot-legal/nova-open-agents`.

Both scripts send `User-Agent: NovaOpenAgent/1.0` so requests are recognised in `/admin/trafik`:
1. Fetch free Eurostat JSON and SHA-256 trust hashes from `exploreworldai.com`.
2. Call `https://legal.exploreworldai.com/api/public/mcp-open` (`search_legal_sources`), optionally authenticating with `LEGAL_API_KEY` obtained via `get_trial_key` or prepaid checkout on `https://legal.exploreworldai.com/en/developers`.

## Run

```bash
python3 free_to_legal_example.py
bun free_to_legal_example.ts
```
