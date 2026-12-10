# Regulatory Intelligence API

## Produktblad
Köpare: teknik- och produktchefer (CTO/CPO), utveckling hos programvarubolag och interna team.
Affärsfråga: hur får vi källbundet beslutsunderlag in i våra egna produkter?
Leverans: befintliga JSON- och CSV-svar, klientexempel och integrationsstöd. Ingen ny API-adress eller databas ingår.

## Kundnytta och faktisk leverans
Underlag för egna regelefterlevnadsfunktioner. Alla sex befintliga intelligence-vyer kan anropas: answer, risk, change, graph, controls och evidence. Befintliga förändringsflöden kompletterar dem. Detta betyder inte obegränsad fullåtkomst: offentlig vy, partnergränser och registrerade täckningsluckor gäller oförändrat.

## Kundflöde
1. Välj ett beslutsfall och registerstöd som passar kundens tillämpning.
2. Läs /api/public/v1/schemas/intelligence.
3. Hämta artikelunderlaget och skilj innehållsstatus från kundens kontrollstatus.
4. Hantera NOT_FOUND och tillfälliga väntesvar; spara originalsvaret med oförändrad hash i kundens system.
5. Följ befintliga regelverksförändringar och aktuella åtkomstregler.

## Reproducerbart exempel
GET /api/public/v1/intelligence/answer?regulation=eu:gdpr&article=32
GET /api/public/v1/intelligence/controls?regulation=eu:gdpr&article=32&format=csv
GET /api/public/v1/regulatory-intelligence/risk-change?industry=software&size=sme

Answer kan ha status NOT_FOUND utan kundens kontrolluppgifter även när evidence innehåller registerkrav. Controls och Evidence använder FOUND när deras listor har underlag. Artikelhistorik saknas i /intelligence/change; regelverksflödet är inte artikelhistorik.

## Avgränsning
Integrationsstöd kan avtalas separat. Befintliga fria svar förblir fria; inga nya nyckelkrav eller betalspärrar införs. Skyddade samband, full historik och administrativa granskningar ingår inte i offentlig vy. API:t granskar inte privata dokument. Inget löfte om realtid, full nationell täckning eller servicenivå görs utan kontroll och separat avtal.

Öppen klientkod är Apache 2.0; registerdata omfattas inte av kodlicensen. Återförsäljning kräver befintlig skriftlig licens. Se INTEGRATION.md och PILOT.md.

Source: NovaCopilot