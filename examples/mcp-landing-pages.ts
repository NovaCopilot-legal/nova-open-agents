// NovaCopilot MCP: de fem regelverkssidorna och en första kontroll mot öppna servern.
// Apache 2.0. Anropar bara offentliga adresser med User-Agent NovaOpenAgent.
// Kör: npx tsx examples/mcp-landing-pages.ts

const BASE = "https://legal.exploreworldai.com";
const ENDPOINT = `${BASE}/api/public/mcp-open`;
const UA = "NovaOpenAgent/1.0 (+https://legal.exploreworldai.com/open-agents/)";

export const LANDING_PAGES = [
  { slug: "eu-ai-act", topic: "EU AI Act" },
  { slug: "gdpr", topic: "GDPR and data transfers" },
  { slug: "dora", topic: "DORA (financial services)" },
  { slug: "law-changes", topic: "EU and Nordic law changes" },
  { slug: "consumer-rights", topic: "Consumer rights and right of withdrawal" },
].map((p) => ({ ...p, url: `${BASE}/en/developers/mcp/${p.slug}` }));

// Samma servernyckel på alla sidor, så klienten får en enda koppling.
export const mcpJson = { mcpServers: { "novacopilot-legal": { url: ENDPOINT } } };

async function rpc(method: string, params: Record<string, unknown> = {}) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream", "user-agent": UA },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  if (!res.ok) throw new Error(`${method} gav ${res.status}: ${await res.text()}`);
  return res.json();
}

async function main() {
  for (const p of LANDING_PAGES) {
    const r = await fetch(p.url, { headers: { "user-agent": UA } });
    console.log(`${r.status} ${p.topic} ${p.url}`);
  }
  const init = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "NovaOpenAgent", version: "1.0" } });
  console.log("Server:", init.result?.serverInfo?.name);
  const tools = await rpc("tools/list");
  console.log("Verktyg:", tools.result?.tools?.length);
  console.log(JSON.stringify(mcpJson, null, 2));
}

if (import.meta.url === `file://${process.argv[1]}`) main();
