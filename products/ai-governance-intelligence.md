# AI Governance Intelligence

## Produktblad
Köpare: AI-ansvariga, juridiska utvecklingsteam och ledning, i samarbete med dataskyddsansvariga.
Affärsfråga: vilka krav och bevis behöver vi hantera för vår AI-användning?
Leverans: artikelbundet kravpaket, kontrolluckor och underlag för kundens ansvarsfördelning. Introduktion och integrationsstöd avgränsas i pilotdialog; priser och servicenivåer är inte fastställda.

## Kundnytta och faktisk leverans
Struktur och beviskrav för kundens arbete med AI Act. /intelligence/controls och /intelligence/evidence ger artikelunderlag. /intelligence/graph ger befintligt grafunderlag och /compliance-intelligence?act=ai-act kompletterande krav. Ingen färdig grafvisualisering eller automatisk inventeringsbedömning ingår. Befintliga åtkomstgränser gäller på alla ytor.

Avgränsa inventeringen per system och artikel hos kunden. Varje POST-lista får innehålla högst 200 ID:n med högst 200 tecken per ID. Överskridanden avvisas med HTTP 400, aldrig med kapad lista. Separata anrop är separata bedömningar; ingen sammanlagd riskpoäng för inventeringen beräknas.

## Kundflöde
1. Dokumentera användningsfall, kundens roll och egen klassificeringsbedömning.
2. Välj tillämpliga artiklar med hjälp av ansvarig granskare.
3. Läs befintliga krav, kontroller och bevistyper.
4. Koppla kundens redovisade kontroll- och bevis-ID:n utan att skicka privata dokument.
5. Fatta beslut om kompletteringar, ansvar och tidsplan i kundens system.

## Reproducerbart exempel
GET /api/public/v1/intelligence/controls?regulation=eu:ai-act&article=9
GET /api/public/v1/intelligence/evidence?regulation=eu:ai-act&article=9
POST /api/public/v1/intelligence/evidence
{"regulation":"eu:ai-act","article":"9","evidence_provided":[]}

Exemplet använder befintliga kontroller för riskhantering. Kundens tillämplighetsbedömning och lagens tillämpningsdatum måste granskas separat. Artikelstödet är inte ett påstående att varje AI-system omfattas. MISSING avser saknade kundreferenser.

## Kundens arbetsmall
Systemreferens, användningsfall, roll, kundens klassificeringsbeslut, tillämplig artikel, krav-ID, kontroll-ID, bevis-ID, intern referens, ansvarig, komplettering, godkännare och beslutsdatum. Uppgifterna stannar i kundens system.

Ingen automatisk systemklassificering, certifiering eller verifiering av kundens kontroller ingår. Trust Score gäller registerunderlaget, inte kundens efterlevnad. Regelverksförändringar läses i befintliga flöden; artikelhistorik saknas.

Source: NovaCopilot