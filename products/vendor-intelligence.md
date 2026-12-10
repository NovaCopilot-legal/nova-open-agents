# Vendor Intelligence

## Produktblad
Köpare: säkerhetsansvariga (CISO), inköp och risk.
Affärsfråga: vilka kontrollunderlag saknas för denna leverantör?
Leverans: vägledd kontrollista, bevisreferenser, redovisade luckor och introduktion till kundens granskningsflöde. Priser och servicenivåer avtalas först efter pilotdialog.

## Kundnytta och faktisk leverans
En regulatorisk kontrollista att skicka till leverantören, exempelvis under DORA. /intelligence/controls ger kontroller och /intelligence/evidence redovisar luckor i kundens bevisreferenser. /regulatory-intelligence/business-impact ger separat generell branschkontext, inte en leverantörsspecifik gap-analys.

## Kundflöde
1. Dokumentera leverantörens uppdrag, ansvarig granskare och kundens bedömning av tillämplighet.
2. Läs registerbundna kontroller för en relevant artikel.
3. Begär underlag från leverantören och koppla referenser till befintliga bevis-ID:n lokalt.
4. Använd befintlig POST med kundens ID-listor för att redovisa saknade referenser.
5. Låt kunden fatta beslut om godkännande, villkor och komplettering.

## Reproducerbart exempel
GET /api/public/v1/intelligence/controls?regulation=eu:dora&article=28
GET /api/public/v1/intelligence/evidence?regulation=eu:dora&article=28
POST /api/public/v1/intelligence/evidence
{"regulation":"eu:dora","article":"28","evidence_provided":[]}

Den tomma bevislistan betyder att kunden inte redovisat några bevis-ID:n. MISSING beskriver en referenslucka, inte en konstaterad brist i leverantörens verksamhet. Det befintliga kontrollagret har tre kontroller och tre bevistyper i detta exempel vid paketeringen; läs alltid aktuell version.

## Kundens arbetsmall
Leverantörsreferens, uppdrag, artikel, kontroll-ID, bevis-ID, intern dokumentreferens, underlagets datum, ansvarig, komplettering, kundens beslut och nästa kundgranskning. Spara allt hos kunden.

Generell branschpåverkan kan läsas på /api/public/v1/regulatory-intelligence/business-impact?industry=software&size=sme. Det svaret är inte leverantörsspecifikt. Inget leverantörsregister, leverantörsbetyg, kreditbetyg eller automatisk beviskontroll ingår.

Source: NovaCopilot