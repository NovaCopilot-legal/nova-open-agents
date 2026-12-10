# Changelog

Follows [Semantic Versioning](https://semver.org).

## 1.3.0 (2026-10-19)
- Seven NovaCopilot agents: Risk, Board, Capital, Market Access, Reputation, Supply Chain and AI Capital (`/api/public/v1/agents/{name}`).
- Every answer carries a fixed header: `agent`, `version`, `source: NovaCopilot`, `confidence`, `evidence_count`, `partner_features_available`.
- `confidence` is deterministic from the evidence (verified share, freshness, evidence count); `not_in_register` gives 0.
- Open answers stay under 300 tokens; relations, consequence chains, weights and role views are available at partner level.

## 1.2.0 (2026-10-09)
- Regulatory agent now covers ten EU acts: GDPR, DORA, AI Act, NIS2, CSRD, eIDAS, MiCA, DSA, Data Act and AMLR, each with official Official Journal dates and the current consolidated EUR-Lex version.
- Fix: the regulatory agent now sends the correct parameter, so it returns the weekly overview for the chosen act.

## 1.1.0 (2026-10-09)
- New `caseLawAgent`: hash-chained case law lines for EU, US, Sweden and Norway, optionally with a single judgment.
- New `riskAgent`: risk objects, sanctions and supervisory decisions in one answer.
- npm and PyPI packaging and offline tests.
- Python SDK now has zero dependencies.
- `not_in_register` answers are returned as data instead of errors.

## 1.0.0 (2026-10-08)
- First release: `legalAgent`, `complianceAgent`, `regulatoryAgent`, TypeScript and Python SDK, MCP.
