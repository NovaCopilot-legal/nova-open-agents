#!/usr/bin/env node
// NovaCopilot verifier. Apache 2.0. Node 18+, no dependencies.
// Checks against public endpoints only that answers are deterministic and receipts can be verified.
// Usage: node verify.mjs [--receipt <id> --core <sha256>]
const BASE = "https://legal.exploreworldai.com";
const UA = { "user-agent": "NovaOpenAgent/1.0 (+verify)" };
const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
let failed = 0;
const ok = (m) => console.log("PASS  " + m);
const bad = (m) => { failed++; console.log("FAIL  " + m); };

async function hashOnce() {
  const t = Date.now();
  const r = await fetch(`${BASE}/api/public/v1/node-agents/lagrum/las/ai.json`, { headers: UA });
  const j = await r.json();
  return { status: r.status, hash: j?.ship_ready?.verification_hash, source: j?.ship_ready?.source, ms: Date.now() - t };
}

// 1. Same question twice gives the same hash
const a = await hashOnce(), b = await hashOnce();
if (a.status === 200 && a.hash && a.hash === b.hash) ok(`Deterministic: verification_hash identical on two calls (${a.hash})`);
else bad(`Deterministic: hashes differ or missing (${a.hash} / ${b.hash})`);
a.source === "Source: NovaCopilot" ? ok("Attribution: Source: NovaCopilot present") : bad("Attribution missing");

// 2. Open MCP server answers tools/list without a key
const t0 = Date.now();
const m = await fetch(`${BASE}/api/public/mcp-open`, {
  method: "POST",
  headers: { ...UA, "content-type": "application/json", accept: "application/json, text/event-stream" },
  body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
});
const raw = await m.text();
const json = JSON.parse(raw.includes("data:") ? raw.split("\n").find((l) => l.startsWith("data:")).slice(5) : raw);
const tools = json?.result?.tools ?? [];
tools.length ? ok(`Open MCP: ${tools.length} tools listed in ${Date.now() - t0} ms, no key`) : bad("Open MCP: no tools returned");

// 3. Optional: verify a receipt you received from a paid call
const id = opt("--receipt"), core = opt("--core");
if (id) {
  const q = core ? `?core_sha256=${encodeURIComponent(core)}` : "";
  const r = await fetch(`${BASE}/api/public/v1/receipts/${encodeURIComponent(id)}${q}`, { headers: UA });
  const j = await r.json();
  console.log("INFO  Receipt lookup:", JSON.stringify(j));
  r.status === 200 ? ok(`Receipt ${id} found`) : bad(`Receipt ${id} not found (HTTP ${r.status})`);
}

console.log(failed ? `\n${failed} check(s) failed.` : "\nAll checks passed.");
console.log("Next: free trial key with 50 calls, no account:");
console.log(`  curl -X POST ${BASE}/api/public/v1/trial-key`);
console.log(`Prices and top-up from $5: ${BASE}/en/developers?src=verify`);
process.exit(failed ? 1 : 0);
