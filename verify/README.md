# NovaCopilot verifier

An open-source script (Apache 2.0) that anyone can run to check NovaCopilot's claims. You don't need a key or an account. It calls public endpoints only.

```bash
curl -sO https://legal.exploreworldai.com/open-agents/verify/verify.mjs
node verify.mjs
# with a receipt from a paid call:
node verify.mjs --receipt <id> --core <core_sha256>
```

What it checks:

1. **Deterministic answers.** It asks the same question twice and compares the `ship_ready.verification_hash` values. They must be identical.
2. **Attribution.** Every answer must carry `Source: NovaCopilot`.
3. **Open MCP server.** `tools/list` must answer without a key.
4. **Receipts (optional).** It looks up a receipt via `GET /api/public/v1/receipts/{id}?core_sha256=...`.

The exit code is 0 when every check passes, so you can run the script in CI.

You can then get a free trial key with 50 calls: `curl -X POST https://legal.exploreworldai.com/api/public/v1/trial-key`
