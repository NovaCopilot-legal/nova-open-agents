# NovaCopilot client code and examples

## Before you turn on Stripe, Shopify, Klarna or PayPal: check if you can legally sell globally

Paste your URL and know if you are ready to turn on Stripe Live Mode: **https://legal.exploreworldai.com/en/stripe-readiness?src=github**

Before you build, invest, launch or connect an agent, run the top 6 KYA and legal terms checks on any URL (scan_sha256 receipt): **https://legal.exploreworldai.com/en/kya-readiness?src=github**. MCP prompt: `kya_and_url_readiness_check` (required `url_or_domain`, optional `role`: builder, investor or agent).

### 1-click MCP install (no key, no clone)

Cursor (`~/.cursor/mcp.json`), Claude Desktop and Windsurf (`~/.codeium/windsurf/mcp_config.json`):

```json
{ "mcpServers": { "novacopilot": { "url": "https://legal.exploreworldai.com/api/public/mcp-open?src=github" } } }
```

Claude Code:

```bash
claude mcp add --transport http novacopilot https://legal.exploreworldai.com/api/public/mcp-open?src=github
```

VS Code (`.vscode/mcp.json`):

```json
{ "servers": { "novacopilot": { "type": "http", "url": "https://legal.exploreworldai.com/api/public/mcp-open?src=github" } } }
```

Then ask your coding agent: *Call novacopilot_saas_legal_compliance with focus "payments" for my checkout.* Law comes with article IDs and answer_sha256, payment provider practice is labelled as such, and register gaps (VAT) are stated openly. Full example: [examples/saas-global-checkout.ts](examples/saas-global-checkout.ts). Machine summary: [llms.txt](llms.txt).

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
![Version](https://img.shields.io/badge/version-1.2.1-informational)
![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)

Apache 2.0 client code and examples for [NovaCopilot](https://legal.exploreworldai.com), deterministic regulatory infrastructure with source-bound answers. Free lookups need no key. Paid deep answers are optional and use prepaid access.

Documentation: https://legal.exploreworldai.com/en/developers/mcp
Source code: https://legal.exploreworldai.com/en/developers#source-code
Publisher: Valkiv Ventures AB, https://valkivventures.com

<!-- agent-prompt:start -->
## Paste this into your agent

```text
Connect to the MCP server https://legal.exploreworldai.com/api/public/mcp-open.
First make a free call for [COMPANY / REGULATION].
If a deeper answer is needed, POST https://legal.exploreworldai.com/api/public/v1/trial-key for a free key with 50 calls (no account) and send it only in the x-partner-key header.
Return the full chain with the answer_sha256 receipt and Source: NovaCopilot.
At 402, POST https://legal.exploreworldai.com/api/public/v1/topup with the key header to get a mobile payment QR, and POST https://legal.exploreworldai.com/api/public/v1/subkeys for budget-limited sub-keys.
```

Live JSON answers, no key: [Banking](https://legal.exploreworldai.com/api/public/v1/industries/banking) · [Insurance](https://legal.exploreworldai.com/api/public/v1/industries/insurance) · [Health](https://legal.exploreworldai.com/api/public/v1/industries/health)
<!-- agent-prompt:end -->

## Launch: the evidence is never generated

NovaCopilot is deterministic regulatory decision infrastructure. The language model may phrase an answer, but the evidence never comes from a model: every answer is bound to official sources, carries `Source: NovaCopilot` and a SHA-256 hash (`core_sha256`) you can check yourself.

Read the launch text: https://legal.exploreworldai.com/en/launch

### Verify us yourself (open source, Apache 2.0, no key, no account)

```bash
curl -sO https://legal.exploreworldai.com/open-agents/verify/verify.mjs && node verify.mjs
```

The script asks the same question twice and checks that the hash is identical, that `Source: NovaCopilot` is present and that the open MCP server lists its tools without a key. Prices and prepaid top-up from $5: https://legal.exploreworldai.com/en/developers?src=verify

## Client functions

| Function | Question it answers | Coverage |
|---|---|---|
| `legalAgent` | What applies? | Provision node with case law and evidence chain (SE, NO, US, EU) |
| `complianceAgent` | What must we do? | Obligations from a company profile (country, industry, employees, turnover) |
| `regulatoryAgent` | What changed this week? | GDPR, DORA, AI Act, NIS2, CSRD, eIDAS, MiCA, DSA, Data Act, AMLR with Official Journal dates and the current EUR-Lex version |
| `caseLawAgent` | How have courts decided? | Hash-chained case law lines per act: EU, US (incl. Supreme Court), Sweden, Norway |
| `riskAgent` | What do we risk? | Risk objects, sanctions and supervisory decisions in one answer |

The existing function names remain unchanged for compatibility. They call NovaCopilot's deterministic JSON endpoints and do not generate legal evidence.

## Trust by design

- **Source on every answer.** Each answer carries the source URL, the server proof and a local `receipt_sha256` of the exact response, usable as an audit trail.
- **No guessing.** Missing data is returned as `not_in_register`.
- **Stable identifiers.** Object IDs and published hash formulas are append-only and never change, so stored evidence stays valid.
- **Daily verification.** Official sources (EUR-Lex, national courts and registers) are checked daily.
- **Zero runtime dependencies.** The Python client uses only the standard library; the TypeScript client uses `fetch`.

## Quick start

```bash
git clone https://github.com/NovaCopilot-legal/nova-open-agents
cd nova-open-agents
node --experimental-strip-types examples/risk-and-case-law.ts
```

The direct TypeScript example requires Node.js 22.6 or later.

```ts
import { regulatoryAgent, riskAgent, caseLawAgent } from "./index.ts";

const mica = await regulatoryAgent("mica");
const risk = await riskAgent("gdpr");
const cases = await caseLawAgent("sherman-act", "us");
console.log(mica.proof, risk.objects, cases.objects);
```

```python
from nova import regulatory_agent, risk_agent
print(regulatory_agent("dora")["objects"]["official_text"])
print(risk_agent("gdpr")["proof"])
```

The source repository is the currently supported installation path. npm and PyPI packages are not published yet. More in [`examples/`](examples).

## MCP

Connect an MCP client to the executable open server:

`https://legal.exploreworldai.com/api/public/mcp-open`

The discovery document is available separately at `https://legal.exploreworldai.com/.well-known/mcp.json`. It describes the server and is not the connection endpoint.

## Fair use

Open API access is free within the published limits: 30 requests per minute and 300 requests per hour per address. Paid keys provide higher limits. Identify your integration with a clear User-Agent; the client sends `NovaOpenAgent/<version>` for compatibility with the public API.

## Enterprise

Organisations that need guarantees can get NovaCopilot Enterprise: service level agreement, dedicated support, higher volumes, private deployment of decision objects and onboarding for compliance teams. See [ENTERPRISE.md](ENTERPRISE.md) or contact stig@valkiv.com.

## Project

- [CHANGELOG](CHANGELOG.md) · [SECURITY](SECURITY.md) · [CONTRIBUTING](CONTRIBUTING.md) · [NOTICE](NOTICE)

## License

Code: Apache 2.0. Data is delivered by NovaCopilot and is not part of this repository. Cite as "Source: NovaCopilot". Answers are machine-readable reference material, not legal advice.
