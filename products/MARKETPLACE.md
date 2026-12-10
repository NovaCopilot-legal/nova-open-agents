# Marknadsplatspaketering och lansering

NovaCopilot Regulatory Intelligence Platform har fyra förberedda produktpaket: Contract Intelligence, Vendor Intelligence, AI Governance Intelligence och Regulatory Intelligence API. Produktblad och exempel finns här. Detta är förberett material, inte publicerade listningar.

Google Cloud Marketplace och AWS Marketplace är målkanaler. Varje paket använder köparens problem, artikelbundet exempel, stödleverans, täckningsluckor, integrationsguide, ansvarsfördelning, supportvillkor och kundmall. Identitet återanvänds från tjänstens befintliga identitetsyta. Apache 2.0 gäller kod, inte registerdata. Pris, servicenivå, licens och marknadsplatsdebitering kräver separat beslut. Ingen betalning eller ansökan aktiveras här.

## Fyra pelare under NovaCopilot Intelligence
Deterministisk, källbunden regelefterlevnadsintelligens. Samma fråga ger alltid samma svar och hash.

| Pelare | Produktblad | Passar erbjudande |
|---|---|---|
| NovaCopilot GDPR Intelligence | [pillar-gdpr.md](pillar-gdpr.md) | Contract, Vendor, API |
| NovaCopilot DORA Intelligence | [pillar-dora.md](pillar-dora.md) | Vendor, API |
| NovaCopilot AI Act Intelligence | [pillar-ai-act.md](pillar-ai-act.md) | AI Governance, API |
| NovaCopilot US AI & Privacy Intelligence | [pillar-us-ai-privacy.md](pillar-us-ai-privacy.md) | AI Governance, API |

Listningstext (Google Cloud och AWS): "NovaCopilot Intelligence delivers deterministic, source-bound regulatory intelligence for GDPR, DORA, the EU AI Act and US AI and privacy rules as 100 to 500 token JSON objects with source, version and hash." Kategori: AI och maskininlärning, säkerhet och efterlevnad. Pris, licens och servicenivå kräver separat beslut.

## Synkat försäljningsunderlag
| Paket | Primär köpare | Kundnytta | Faktisk leverans och gräns |
|---|---|---|---|
| Contract Intelligence | Juridik, inköp, DPO | Mindre manuell källkontroll vid avtalsgranskning | /intelligence/controls och /intelligence/evidence där stöd finns; kunden kopplar själv villkoren. GDPR artikel 28 saknar kontrollkopplingar. |
| Vendor Intelligence | CISO, inköp, risk | Kontrollista att begära leverantörsunderlag mot | Referensluckor via /intelligence/evidence; /regulatory-intelligence/business-impact är generell branschkontext, inte leverantörsanalys. |
| AI Governance Intelligence | AI-ansvariga, juridiska utvecklingsteam, ledning | Struktur och beviskrav för AI Act | Artikelkontroller, bevis, /intelligence/graph och /compliance-intelligence?act=ai-act; inte färdig grafvisualisering eller automatisk klassificering. |
| Regulatory Intelligence API | CTO/CPO, utveckling | Underlag för egna regelefterlevnadsfunktioner | Sex intelligence-vyer och befintliga förändringsflöden inom gällande åtkomst, inte obegränsad fullåtkomst. |

Avtalspitchen: "Vi ger dina jurister källbundet kravunderlag och kontrollistor där registerstöd finns. Ni kopplar själva avtalsvillkoren och bedömer tillämpligheten." Säg aldrig "Vi läser dina avtal" eller "komplett PUB-granskning". Sparade timmar ska mätas i kundpilot, inte utlovas.

## Kontroller före marknadsplatsansökan
- Köparen ska förstå den manuella kopplingen, täckningsluckorna och ansvarsfördelningen före köp.
- Utelämnad industry eller size innebär alla registrerade profiler, inte en gissad kundprofil. Mid och enterprise kan ha samma underlag; inga konstgjorda skillnader får säljas.
- POST över 200 ID:n per lista eller 200 tecken per ID ska ge strukturerat HTTP 400. Testa gränserna 200 och 201 samt trasig JSON på avsedd driftadress före ansökan.
- Vendor säljs inte som leverantörsbedömning från generell branschpåverkan, AI Governance inte som färdig grafvisualisering och API-paketet inte som full grafåtkomst.

## Föreslagen ordning
Vecka 1: kontrollera ett säljfall per paket mot aktuellt register och originalkällor. AI Governance och API prioriteras. Contract har en konstaterad kontrollucka för GDPR artikel 28 och säljs inte som komplett avtalsanalys.
Vecka 2: använd produktblad, integrationsguide och kundmall i avgränsade pilotdialoger.
Vecka 3 till 4: sök en designkund per paket; mät användbart underlag, återkomst och betalningsvilja för stödet.
Vecka 5 till 6: välj erbjudanden med kundnytta och besluta om marknadsplatsansökningar. Tidslinjen är ett förslag, inte en garanti.

## Villkor före lansering
Exemplen ska fungera med verkliga registerkrav och redovisade luckor. Kontrollstatus märks som baserad på kunduppgifter. Hashbevis får inte ändras. Kalla och varma svarstider, åtkomstgränser och källstatus kontrolleras. Ingen full nationell täckning, realtid, certifiering eller verifiering utlovas utan underlag.

Source: NovaCopilot