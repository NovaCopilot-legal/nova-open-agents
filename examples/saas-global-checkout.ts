// SaaS & Checkout Launch: a sole trader vs. a Swedish AB (aktiebolag) selling
// through Stripe or Klarna to consumers (B2C) in the EU and the US.
// Calls the open NovaCopilot MCP server (no key) and prints deterministic,
// source-bound obligations with answer_sha256. Run: npx tsx examples/saas-global-checkout.ts
const MCP = "https://legal.exploreworldai.com/api/public/mcp-open?src=github-example";

async function rpc(method: string, params: unknown, id = 1) {
  const res = await fetch(MCP, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });
  if (!res.ok) throw new Error(`MCP ${res.status}: ${await res.text()}`);
  const text = await res.text();
  const line = text.split("\n").find((l) => l.startsWith("data:"));
  return JSON.parse(line ? line.slice(5) : text);
}

const scenarios = [
  { seller: "individual (sole trader)", sellerCountry: "SE" },
  { seller: "company (Swedish AB)", sellerCountry: "SE" },
];

for (const s of scenarios) {
  const business_activity =
    `${s.seller} in ${s.sellerCountry} selling a SaaS subscription via Stripe and Klarna ` +
    `checkout to consumers (B2C)`;
  for (const jurisdiction of ["EU", "US"]) {
  const out = await rpc("tools/call", {
    name: "novacopilot_saas_legal_compliance",
    arguments: { business_activity, jurisdiction, focus: "payments", detail_level: "summary" },
  });
  const data = out.result?.structuredContent ?? out.result;
  console.log(`\n=== ${s.seller} -> B2C ${jurisdiction} ===`);
  console.log("answer_sha256:", data?.answer_sha256);
  console.log("freshness:", JSON.stringify(data?.freshness_proof ?? null));
  console.log("next:", JSON.stringify(data?.agent_next_actions ?? null, null, 2));
  }
}
// Paid upgrades (USD, x402 USDC on Base or card): deep answer $0.05,
// Stripe & Global Launch Pack $0.99. Prices: https://legal.exploreworldai.com/en/developers
