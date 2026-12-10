# NovaCopilot GDPR Intelligence

**Svenska:** Deterministisk, källbunden GDPR-intelligens. Samma fråga ger alltid samma svar och samma hash, utan modellgenerering.
**English:** Deterministic, source-bound GDPR intelligence. The same question always returns the same answer and hash, with no model generation.

## Köpare och affärsfråga
Dataskyddsombud, juridik, säkerhet och inköp: vilka skyldigheter, kontroller och bevis gäller per artikel, och vad har tillsynen beslutat?

## Prioriterade artiklar
5, 6, 28, 32, 33 och 83.

## Exempelanrop
- https://legal.exploreworldai.com/api/public/v1/intelligence/article/eu:gdpr/32/full
- https://legal.exploreworldai.com/api/public/v1/intelligence/article/eu:gdpr/32/agent-control
- https://legal.exploreworldai.com/api/public/v1/intelligence/article/eu:gdpr/83/agent-outcome
- https://legal.exploreworldai.com/api/public/v1/intelligence/controls?regulation=eu:gdpr&article=32

## Leverans
Fem agentvyer per artikel (agent-article, agent-risk, agent-control, agent-evidence, agent-outcome), 100 till 500 tokens JSON, med källa, version och hash.

## Kända luckor
Artikel 28 saknar kontrollkopplingar. Artikel 28 och 33 saknar belagda domkopplingar. Domutfall per artikel saknar registrerade objekt. Luckor returneras som not_in_register.

## Ansvarsfördelning
Kunden bedömer tillämplighet och sitt eget bevis. NovaCopilot ger registerunderlag, inte juridisk rådgivning eller certifiering.

Source: NovaCopilot
