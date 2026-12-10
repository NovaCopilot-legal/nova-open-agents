# Contract Intelligence

## Produktblad
Köpare: juridik, inköp och dataskyddsombud (DPO).
Affärsfråga: vilka regulatoriska krav behöver avtalet hantera?
Leverans: granskningsmall, koppling till befintliga krav och underlag för kompletteringar. Introduktion och stöd avgränsas i pilotavtal. Inga fastställda priser eller tillgänglighetsgarantier.

## Kundnytta och förväntan
Vi läser inte dina avtal. Vi ger dina jurister källbundet kravunderlag och kontrollistor där registerstöd finns, för att validera avtalsvillkor mot relevanta regler. Kunden kopplar själv villkoren till krav och kontroll-ID:n. Målet är mindre manuell källkontroll; faktisk tidsbesparing mäts i piloten och inga sparade timmar utlovas. GDPR artikel 28 har den uttryckliga täckningslucka som beskrivs nedan.

## Kundflöde
1. Välj avtalstyp, ansvarig och tillämpliga artiklar.
2. Läs befintligt artikelunderlag och dokumentera täckningsluckor.
3. Koppla avtalsvillkor och kundens bevisreferenser till tillgängliga krav i kundens eget system.
4. Låt en ansvarig jurist granska krav, undantag och avtalsvillkor.
5. Spara beslut och oförändrat API-svar i kundens avtalsprocess.

## Reproducerbart exempel och faktisk lucka
GET /api/public/v1/intelligence/controls?regulation=eu:gdpr&article=28
GET /api/public/v1/intelligence/evidence?regulation=eu:gdpr&article=28

Artikel 28 saknar kontroll- och beviskopplingar i dagens kontrollager. Ett NOT_FOUND i dessa vyer betyder att stödet saknas, inte att avtalet saknar skyldigheter. Detta är därför ett avgränsningsprov, inte en fullständig avtalsgranskning.

Kompletterande säkerhetsunderlag kan läsas med:
GET /api/public/v1/intelligence/controls?regulation=eu:gdpr&article=32

Artikel 32 ersätter inte artikel 28. Sälj inte detta paket som komplett biträdesavtalsanalys innan artikelunderlaget och kundens granskningsprocess har kontrollerats.

## Kundens arbetsmall
Avtalsreferens, avtalsversion, tillämplig artikel, registerkrav-ID, avtalsvillkorets referens, intern bevisreferens, komplettering, ansvarig, mål för åtgärd, juristens beslut och beslutsdatum. Alla fält fylls och sparas hos kunden, inte hos NovaCopilot.

Ingen dokumenttolkning, dokumentuppladdning, lagring eller avtalsförhandling ingår. Kontrollstatus är baserad på kunduppgifter, inte granskade bevis. Trust Score gäller registerunderlaget.

Source: NovaCopilot