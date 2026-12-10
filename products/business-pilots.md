# Source-bound business pilots

These are editorial pilot summaries over existing sources, not new API contracts or exclusive vendor products. Build your own customer experience; customer documents, contracts and decisions stay in your system. No Amazon product integration or customer relationship is asserted.

## Marketplace seller checks

What must a marketplace check before a trader can sell to EU consumers?

Role: Online platform allowing consumers to conclude distance contracts with traders. Jurisdiction: European Union. Existing offering: Regulatory Intelligence API.

Not released: Article 30 is incomplete in the register and Articles 29 and 30 have no matching source receipts. No verified marketplace answer is available yet.

- [DSA Article 29](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A32022R2065): no matching receipt. Registered source snapshot hash: c354adfbe76cdd2cec7ae6de2d5665749d3ff6d40190f61ed48aef0ce5ed31b6.

- [DSA Article 30](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A32022R2065): no matching receipt; incomplete text. Registered source snapshot hash: c0d9aa17c3cb46d4b2fef3ea288b0d9460de50ada1787dfe02cf08727548ca6d.

## Cloud procurement for finance

What must a financial entity consider when buying cloud services?

Role: Financial entity within DORA's scope. Jurisdiction: European Union. Existing offering: Vendor Intelligence · Contract Intelligence.

Source texts checked; the English editorial summary is not independently verified. Latest source check: 2026-11-28.

An in-scope financial entity remains responsible for its DORA obligations when using an ICT provider. Before contracting, assess criticality, relevant risks, provider suitability and conflicts of interest. Document the arrangement in the information register and allocate rights and duties in writing, including the contractual elements required by Article 30. Services supporting critical or important functions require additional contractual safeguards.

Action basis: Identify the function and provider, record the Article 28 assessment, and manually map your contract clauses to Article 30 in your own system.

Timing: Pre-contract assessment before entering the arrangement; ongoing responsibilities continue during the service.

Scope: DORA Articles 2, 28 and 30 only. Article 2 exclusions and proportionality apply. These are the financial buyer's duties, not identical duties for every cloud supplier. The linked object covers Article 30 only; it does not decide applicability under Article 2. No contract is read or approved.

- [DORA Article 2](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A32022R2554): source text checked 2026-11-28. Registered source snapshot hash: 82fe1bfda24f5bbe454bff84437aa2db61a1ea82fb5513017d0aef584f51ec39.

- [DORA Article 28](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A32022R2554): source text checked 2026-11-28. Registered source snapshot hash: b4ae89051f5ce6165786d215f925ded5a537d913f22e8adc6252ee1dc1d052e5.

- [DORA Article 30](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A32022R2554): source text checked 2026-11-28. Registered source snapshot hash: 6be59c2443f474ea1fb9e1100eb53f8d52fb6553300d98b73a0edbbac5cf32fe.

Existing request: GET /api/public/v1/intelligence/article/eu:dora/30/obligations

Law-version watch: GET /api/public/v1/law-changes?acts=dora

## Swedish workplace changes

What must a Swedish employer do before a significant operational change?

Role: Employer planning a significant operational or employment change. Jurisdiction: Sweden. Existing offering: Regulatory Intelligence API.

Source texts checked; the English editorial summary is not independently verified. Latest source check: 2026-10-30.

Under MBL section 11, an employer bound by a collective agreement must initiate negotiations with that union before deciding on a significant operational change or a significant change for its members. Exceptional grounds can permit a decision first. Section 13 extends negotiation duties in specified situations involving other unions or employers without a collective agreement. Section 4 permits certain collective-agreement variations, subject to its limits.

Action basis: Identify affected unions and collective agreements, establish which negotiation duty applies, and record the timing and supporting material in your own system.

Timing: Before the decision under section 11, subject to its exceptional-grounds rule; no fixed number of days is stated here.

Scope: MBL sections 4, 11 and 13 only, not a complete redundancy or transfer checklist. The Swedish original is authoritative; the English summary is not legal advice. No judgment connection has been established for this pilot. This does not extend the US Employer Pack to Sweden.

- [MBL 4 §](https://data.riksdagen.se/dokument/sfs-1976-580.text): source text checked 2026-10-30. Registered source snapshot hash: b769878eaa2f85f1577ce061a02f4372ad99844de866bf4bc18f54322544adae.

- [MBL 11 §](https://data.riksdagen.se/dokument/sfs-1976-580.text): source text checked 2026-10-30. Registered source snapshot hash: 879cb34ab4f597250e40d8546a3eaaa3e0a846fcc5e4219ca2e5f00414f94787.

- [MBL 13 §](https://data.riksdagen.se/dokument/sfs-1976-580.text): source text checked 2026-10-30. Registered source snapshot hash: 3836902b16e0ed0b4c681f264057791080a02257b395fdf054095d7c3a32a22d.

Existing request: GET /api/public/v1/provisions?id=provision:se:medbestammandelagen:11

## Incremental monitoring

The existing /risk-changes feed is US-only. Its next_since, poll_next, more and ETag are existing fields, not new fields added by this pilot. Save the complete page in your own system before acknowledging next_since. Keep filters and follow every more page. Keep ETags scoped to the exact URL. Do not advance a checkpoint on stale, pending, 429 or 503 responses.

Run one bounded round with Python 3, no dependencies: python3 risk_change_watch.py --since 2026-11-20T00:00:00Z --output ./customer-risk-watch. Download [risk_change_watch.py](../examples/risk_change_watch.py). Checkpoint and responses are local to the calling customer; no NovaCopilot database is created. Make your own acknowledgement idempotent when adapting this to your system. Restart from the last acknowledged checkpoint after an interruption or page limit.

For a single judgment: GET /api/public/v1/praxis-loop/changes?id=se:ad-1994-10, then follow the returned poll_next. This is a protocol example, not a business-pilot case connection. There is no paginated next_since field on that endpoint.

## Access and evidence

Open source code is Apache 2.0. Source data and access rights are not granted by that code licence. Existing public, paid and contractual boundaries apply unchanged. Do not publish protected relationships, audit trails or decision chains from keyed responses. Store original responses without recomputing or replacing their evidence hashes. No universal RAG-suitability badge or audit pack is promised.

Source: NovaCopilot
