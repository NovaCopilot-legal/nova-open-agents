# Gemensam integrationsguide

Basadress: https://legal.exploreworldai.com. Alla adresser nedan använder befintligt /api/public/v1-prefix. Kunddokument stannar i kundens system.

## API-koppling
Contract: intelligence/{controls,evidence,answer,risk}.
Vendor: samma vyer samt regulatory-intelligence/business-impact för generell branschkontext.
AI Governance: samma vyer, intelligence/graph och compliance-intelligence?act=ai-act.
API-paketet: intelligence/{answer,risk,change,graph,controls,evidence} samt regulatory-intelligence/{risk-change,enforcement,business-impact,regulatory-momentum,risk-velocity,enforcement-velocity,early-warning}.

## Hämta kontrollunderlag
```javascript
const origin = "https://legal.exploreworldai.com";
const query = new URLSearchParams({ regulation: "eu:dora", article: "28" });
const response = await fetch(`${origin}/api/public/v1/intelligence/controls?${query}`);
if (!response.ok) throw new Error(`Hämtningen avbröts: ${response.status}`);
const result = await response.json();
if (result.status === "FOUND") console.log(result.controls, result.required_evidence);
else console.log("Kontrollunderlag saknas eller är tillfälligt otillgängligt.");
```

## Redovisa bevisreferenser
```javascript
const response = await fetch("https://legal.exploreworldai.com/api/public/v1/intelligence/evidence", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ regulation: "eu:dora", article: "28", evidence_provided: [] }),
});
if (!response.ok) throw new Error(`Hämtningen avbröts: ${response.status}`);
const result = await response.json();
console.log(result.evidence_gaps);
```

Tom lista betyder inga redovisade bevis-ID:n; utelämnad lista betyder okända bevis. Välj endast befintliga ID:n som kunden faktiskt kan hänvisa till. API:t granskar inte bevisen. Skicka aldrig privata dokument, personuppgifter eller hemligheter.

controls_met använder krav-ID:n från answer.evidence[].requirement, inte control-ID:n från controls.controls[].id. Skicka bara kundbedömda uppfyllda krav, aldrig hela listan automatiskt. Befintliga gränser: 200 strängar per lista, 200 tecken per sträng.

## Bransch och företagsstorlek
Regulatory-flödena accepterar industry=ai|software|cybersecurity|startup och size=sme|mid|enterprise. Utelämnade parametrar innebär ingen filtrering; svaret anger industry="all" respektive size="all". Okända värden hanteras för närvarande på samma sätt, inte som bekräftade kundprofiler. Klienten bör kontrollera värdena före anropet.

Profilerna följer regelverkets registrerade tillämpningsområde, inte leverantörens faktiska egenskaper. Mid och enterprise har samma registrerade urval för software i dag. Samma underlag betyder inte samma individuella risk, och inga skillnader ska fabriceras. Kunden behöver fortfarande bedöma tillämplighet och undantag.

## POST-gränser och strukturerade fel
Varje controls_met- och evidence_provided-lista accepterar högst 200 strängar med högst 200 tecken per sträng. Inga listor eller ID:n kapas. Överskridande ger HTTP 400 med error.code="INVALID_INPUT" och error.details som anger field, code och limit. Listgränsen har code="LIST_LIMIT_EXCEEDED"; stränggränsen har code="STRING_LIMIT_EXCEEDED". Felaktiga typer avvisas också. Trasig JSON ger error.code="INVALID_JSON". Felsvar lagras inte i cache.

Exempel på felinnehållet för 201 bevisreferenser:
```json
{"error":{"code":"INVALID_INPUT","details":[{"field":"evidence_provided","code":"LIST_LIMIT_EXCEEDED","limit":200}]}}
```

Klienten ska inte kapa referenser för att få igenom anropet. Avgränsa kundens arbete per system och artikel. Om flera anrop behövs sparar kunden deras fullständiga underlag separat; tjänsten sammanför inte riskpoäng eller bedömningar över anrop. Giltiga svar och hashbevis är oförändrade. Detta är förberedd lanseringsdokumentation; driftbeteendet ska kontrolleras efter publicering.

## Tolkning
Answer och Risk har efterlevnadsstatus baserad på kunduppgifter. NOT_FOUND utan controls_met kan förekomma trots registrerade krav. Controls och Evidence har innehållsstatus FOUND eller NOT_FOUND. MISSING avser referensluckor, inte konstaterade verksamhetsbrister.

Trust Score gäller registerunderlag, inte verifiering eller efterlevnad. Risk Score bygger på sanktionsramar och beslut, inte individuell företagsrisk. Maxbelopp är inte utfärdade böter. Beslut kan avse hela regelverket. timestamp är inte ett verifieringsdatum; visa Ej verifierad ännu när verklig verifiering saknas.

Spara originalsvaret med hash och transaction_id oförändrade hos kunden. Använd inga nya hashformler. format=csv stöds. Befintliga klientexempel ../sheets/nova.gs och ../excel/nova.ts är inte installerade marknadsplatsappar.

Regulatory-flöden accepterar industry=ai|software|cybersecurity|startup och size=sme|mid|enterprise. Inget leverantörs-ID finns. intelligence/change saknar artikelhistorik; kalla inte regelverksflödet artikelbevakning. Schema: /api/public/v1/schemas/intelligence. Gamla /intelligence?q= lämnas oförändrad.

Åtkomstgränser gäller även MCP. Apache 2.0 gäller klientkod, inte registerdata eller skyddade samband. Återförsäljning kräver befintlig skriftlig licens. Fria svar förblir fria.

Source: NovaCopilot