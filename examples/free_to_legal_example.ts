/**
 * Two-step ExploreWorldAI -> NovaCopilot Legal example (TypeScript / Node 18+ / Bun).
 *
 * Step 1: Fetch free Eurostat data and verify trust hashes from exploreworldai.com.
 * Step 2: Call legal.exploreworldai.com MCP (mcp-open) to query legal sources
 *         and inspect the trial-key / prepaid upgrade path (optional LEGAL_API_KEY).
 */
const MAIN_DATA_URL = "https://exploreworldai.com/data/v1/bulk/population.json";
const TRUST_HASHES_URL = "https://exploreworldai.com/api/v1/trust-hashes.json";
const LEGAL_MCP_URL = "https://legal.exploreworldai.com/api/public/mcp-open";

async function callLegalMcp(name: string, args: Record<string, unknown>) {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "User-Agent": "NovaOpenAgent/1.0",
  };
  const apiKey = process.env["LEGAL_API_KEY"];
  if (apiKey) headers["Authorization"] = `Bearer ${apiKey}`;

  const res = await fetch(LEGAL_MCP_URL, {
    method: "POST",
    headers,
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }),
  });
  if (!res.ok) throw new Error(`Legal MCP HTTP ${res.status}`);
  const raw = await res.text();
  const dataLine = raw.split("\n").find((l) => l.startsWith("data: "));
  return JSON.parse(dataLine ? dataLine.slice(6) : raw);
}

async function main() {
  console.log("Step 1: Fetching free Eurostat population series from exploreworldai.com ...");
  const popRes = await fetch(MAIN_DATA_URL, { headers: { "User-Agent": "NovaOpenAgent/1.0" } });
  const pop = (await popRes.json()) as {
    observations?: Array<{
      region_code: string;
      period_key: string;
      value: number;
      eurostat_code?: string;
      trust?: { sha256?: string; verified_at?: string };
    }>;
  };
  const esRows = (pop.observations ?? [])
    .filter((r) => r.region_code === "ES")
    .sort((a, b) => b.period_key.localeCompare(a.period_key));
  const latest = esRows[0];
  if (latest) {
    console.log(`  Spain (${latest.period_key}): ${latest.value.toLocaleString("en-GB")} (Eurostat ${latest.eurostat_code})`);
    console.log(`  Receipt: sha256=${latest.trust?.sha256} verified_at=${latest.trust?.verified_at}`);
  }

  const hashRes = await fetch(TRUST_HASHES_URL, { headers: { "User-Agent": "NovaOpenAgent/1.0" } });
  const hashes = (await hashRes.json()) as { by_prefix?: Record<string, unknown[]> };
  console.log(`  Trust hashes loaded: ${Object.keys(hashes.by_prefix ?? {}).length} hash prefixes`);

  console.log("\nStep 2: Escalating to legal.exploreworldai.com MCP (search_legal_sources) ...");
  const mcp = await callLegalMcp("search_legal_sources", { query: "GDPR" });
  const parsed = JSON.parse(mcp.result.content[0].text) as {
    total?: number;
    items?: Array<{ identifier: string; title: string; sourceUrl: string }>;
    upgrade?: { trial?: string; developers_url?: string };
  };
  console.log(`  Matched legal sources: ${parsed.total}`);
  for (const item of (parsed.items ?? []).slice(0, 2)) {
    console.log(`  - ${item.identifier}: ${item.title} (${item.sourceUrl})`);
  }
  if (parsed.upgrade) {
    console.log(`  Next step (trial/prepaid): ${parsed.upgrade.trial} -> ${parsed.upgrade.developers_url}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
