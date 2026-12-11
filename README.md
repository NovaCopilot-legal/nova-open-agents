# NovaCopilot client code and examples

Apache 2.0 client code and examples for NovaCopilot deterministic regulatory infrastructure, with sources and SHA-256 receipts.

NovaCopilot is global decision infrastructure for regulation, risk, compliance and action. Your product calls it and gets a short deterministic JSON decision object with the legal provision, the official source, a source receipt and an `answer_sha256`. Same input, same answer, same hash. Source: NovaCopilot.

- MCP server (no key): https://legal.exploreworldai.com/api/public/mcp-open?src=github
- Developers, prices and keys: https://legal.exploreworldai.com/en/developers?src=github
- MCP page with live quality score: https://legal.exploreworldai.com/en/developers/mcp?src=github
- Independent check: [Glama](https://glama.ai/mcp/connectors/com.exploreworldai.legal/novacopilot) ![Glama score](https://glama.ai/mcp/connectors/com.exploreworldai.legal/novacopilot/badges/score.svg)
- Dataset: https://huggingface.co/NovaCopilot
- Publisher: [Valkiv Ventures AB](https://valkivventures.com), Stockholm, Sweden

### A real call and its answer

Request (MCP `tools/call`, free, no key):

```json
{ "name": "novacopilot_saas_legal_compliance",
  "arguments": { "business_activity": "third-country-transfer", "jurisdiction": "EU" } }
```

Answer, shortened (recorded 2026-12-11 from the production server 2.11.2):

```json
{
  "deterministic": true,
  "status": "ok",
  "regulations": ["GDPR"],
  "obligations": ["gdpr-art-44-controller", "gdpr-art-44-processor", "gdpr-art-28-processor"],
  "chain": ["third-country-transfer", "jurisdiction:eu", "regulation:eu:gdpr", "control:gdpr-art-44-controller", "consequence:gdpr-art-83-5", "action:gdpr-art-44-controller"],
  "register_gaps": [],
  "freshness_proof": {
    "checked_at": "2026-11-13",
    "status": "verified",
    "receipt": "https://legal.exploreworldai.com/api/public/v1/memory/verify?act=gdpr&article=44"
  },
  "source": "Source: NovaCopilot",
  "answer_sha256": "b24ed401fff0815ab4893bf8e8780a74d5cdc9402fba4daaf0165f2e9eea9b92"
}
```

Verify any answer later for free with the `novacopilot_verify_receipt` tool. If the source or register changes, the hash changes.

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
![Version](https://img.shields.io/badge/version-1.4.0-informational)
![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)

Client code for [NovaCopilot](https://legal.exploreworldai.com/?src=github), a deterministic regulatory infrastructure layer. Free open tools for companies, municipalities and public bodies. No key, no contract, no pilot.

The agents return ready machine-readable agent objects (obligations, deadlines, risk, sanctions, case law, evidence chain), so you do not need your own RAG, GPU or rule interpretation. They work without a language model; plug them into any assistant when you want natural language on top.

Documentation: https://novacopilot-legal.github.io/nova-open-agents-docs/
Website: https://exploreworldai.com · Knowledge and evidence layer: https://legal.exploreworldai.com
Publisher: Valkiv Ventures AB, Reg. no. 556995-1311, VAT SE556995131101, D-U-N-S® 352720102, Kungsgatan 8, 111 43 Stockholm, Sweden. https://valkivventures.com

## Agents

| Agent | Question it answers | Coverage |
|---|---|---|
| `legalAgent` | What applies? | Provision node with case law and evidence chain (SE, NO, US, EU) |
| `complianceAgent` | What must we do? | Obligations from a company profile (country, industry, employees, turnover) |
| `regulatoryAgent` | What changed this week? | GDPR, DORA, AI Act, NIS2, CSRD, eIDAS, MiCA, DSA, Data Act, AMLR with Official Journal dates and the current EUR-Lex version |
| `caseLawAgent` | How have courts decided? | Hash-chained case law lines per act: EU, US (incl. Supreme Court), Sweden, Norway |
| `riskAgent` | What do we risk? | Risk objects, sanctions and supervisory decisions in one answer |
| `riskAgentV2` | What do we risk right now? | Verified sanctions and recent events per company |
| `boardAgent` | What does the board need to know? | Change, risk and capital per company |
| `capitalAgent` | How is capital affected? | SEC 10-K capital expenditure |
| `marketAccessAgent` | Where are we verified to operate? | Filings and supervisory decisions per jurisdiction |
| `reputationAgent` | Which verified events affect trust? | Sanctions and judgments as respondent only |
| `supplyChainAgent` | What applies to our supply chain? | EU and US value chain and product rules |
| `aiCapitalAgent` | Where does capital flow in AI? | 10-K capital expenditure across AI companies |

Every answer from the seven agents above starts with the same header:

```json
{ "agent": "Board Agent", "version": "1.3.0", "source": "NovaCopilot", "confidence": 0.91, "evidence_count": 12, "partner_features_available": true }
```

## Trust by design

- **Source on every answer.** Each answer carries the source URL, the server proof and a local `receipt_sha256` of the exact response, usable as an audit trail.
- **No guessing.** Missing data is returned as `not_in_register`.
- **Stable identifiers.** Object IDs and published hash formulas are append-only and never change, so stored evidence stays valid.
- **Daily verification.** Official sources (EUR-Lex, national courts and registers) are checked daily.
- **Zero dependencies.** The Python SDK uses only the standard library; the TypeScript SDK uses `fetch`.

## Quick start

```bash
git clone https://github.com/NovaCopilot-legal/nova-open-agents
cd nova-open-agents
node --experimental-strip-types examples/risk-and-case-law.ts
node --experimental-strip-types examples/evidence-depth.ts   # more calls, better answers (Evidence Graph)
node --experimental-strip-types examples/eu-national-answers.ts
```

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

npm and PyPI packages (`nova-open-agents`) are prepared and will be published shortly. More in [`examples/`](examples).

Finance and crypto, keyless, about 20 lines each: [`dora-ict-incident-check.ts`](examples/dora-ict-incident-check.ts) (DORA art. 17 to 19, banks and insurers), [`mica-stablecoin-casps.ts`](examples/mica-stablecoin-casps.ts) (MiCA authorisation), [`amlr-cash-limit-kyb.ts`](examples/amlr-cash-limit-kyb.ts) (AMLR obliged entities and due diligence). Each prints the legal basis, SHA-256 and any open gap.

## MCP

### National business answers

`examples/eu-national-answers.ts` reads EU requirements, registered actions and national supervisory evidence through the existing public Answer Kit API. Checked examples cover German security guidance, French security enforcement, Italian legal basis, Irish security and breach notification, Spanish legal basis and information, and Dutch customer information. Guidance is not a sanction or court precedent. EU article verification does not verify a national decision: national checks cover only the saved original excerpt, expire after 30 days and carry their own hash. These are not full-text or appeal checks; Spain's decision date remains unknown. Missing national evidence stays explicit. Detailed graph relationships still require authorised access. Source: NovaCopilot.

Connect any MCP assistant to `https://legal.exploreworldai.com/.well-known/mcp.json`.

## Fair use

Open access is free. Identify your integration with a clear User-Agent (the SDK sends `NovaOpenAgent/<version>`). Unknown high-volume crawlers are limited to 100 requests per minute.

## Enterprise

Organisations that need guarantees can get NovaCopilot Enterprise: service level agreement, dedicated support, private deployment of agent objects and onboarding for compliance teams. See [ENTERPRISE.md](ENTERPRISE.md) or contact stig@valkiv.com.

## Project

- [CHANGELOG](CHANGELOG.md) · [SECURITY](SECURITY.md) · [CONTRIBUTING](CONTRIBUTING.md) · [NOTICE](NOTICE)

## License

Code: Apache 2.0. Data is delivered by NovaCopilot and is not part of this repository. Cite as "Source: NovaCopilot". Answers are machine-readable reference material, not legal advice.

## Agent skills

Ready SKILL.md files: [skills/](skills/README.md).
