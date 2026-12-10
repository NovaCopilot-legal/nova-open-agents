// NovaCopilot compliance agent. Apache 2.0. Zero dependencies (Node 22+).
// Watches your project and asks the NovaCopilot Law Changes Feed what changed
// for the areas your new code touches. Run:
//   NOVACOPILOT_API_KEY=... node --experimental-strip-types watch.ts [dir]
import { watch, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const API = "https://legal.exploreworldai.com/api/public/v1/law-changes";
const KEY = process.env.NOVACOPILOT_API_KEY;
const DIR = process.argv[2] ?? ".";
const DEBOUNCE_MS = Number(process.env.NOVACOPILOT_DEBOUNCE_MS ?? 30_000);
const SINCE = process.env.NOVACOPILOT_SINCE ?? new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
const CODE = new Set([".ts", ".tsx", ".js", ".jsx", ".py", ".go", ".rs", ".java", ".sql", ".tf", ".yaml", ".yml"]);
const IGNORE = /(^|[\\/])(node_modules|\.git|dist|build|\.next)([\\/]|$)/;

// Signals in source code mapped to Law Changes Feed profiles.
const SIGNALS: [RegExp, string][] = [
  [/openai|anthropic|@ai-sdk|langchain|llama|transformers|embedding/i, "ai"],
  [/email|phone|personnummer|ssn|address|user_?id|cookie|analytics|tracking/i, "personal_data"],
  [/stripe|payment|iban|ledger|invoice|wallet/i, "financial_services"],
  [/s3|bucket|postgres|supabase|mongodb|dynamodb|bigquery|create table/i, "personal_data"],
];

if (!KEY) {
  console.error("Set NOVACOPILOT_API_KEY. Get an instant key from $5: https://legal.exploreworldai.com/en/developers#balance");
  process.exit(1);
}

const pending = new Set<string>();
let timer: ReturnType<typeof setTimeout> | undefined;

function profilesFor(files: string[]): string[] {
  const found = new Set<string>();
  for (const f of files) {
    let text = "";
    try { if (statSync(f).size < 512_000) text = readFileSync(f, "utf8"); } catch { continue; }
    for (const [re, p] of SIGNALS) if (re.test(text)) found.add(p);
  }
  return [...found];
}

async function check() {
  const files = [...pending]; pending.clear();
  const profiles = profilesFor(files);
  if (!profiles.length) return;
  const url = `${API}?since=${SINCE}&profile=${profiles.join(",")}`;
  const res = await fetch(url, { headers: { "x-partner-key": KEY!, "user-agent": "NovaOpenAgent compliance-agent/1.0" } });
  if (res.status === 402) { console.error("Balance empty. Top up: https://legal.exploreworldai.com/en/developers#balance"); return; }
  if (!res.ok) { console.error(`NovaCopilot answered ${res.status}`); return; }
  const data: any = await res.json();
  console.log(`\n[NovaCopilot] ${profiles.join(", ")}: ${data.matched ?? 0} change(s) since ${SINCE}`);
  for (const c of (data.changes ?? []).slice(0, 5)) console.log(` - ${c.act_id ?? c.id} ${c.celex ?? ""} version ${c.version_date ?? ""} (${c.status ?? ""})`);
}

watch(DIR, { recursive: true }, (_e, name) => {
  if (!name || IGNORE.test(name) || !CODE.has(extname(name))) return;
  pending.add(join(DIR, name));
  clearTimeout(timer);
  timer = setTimeout(() => check().catch((e) => console.error(e.message)), DEBOUNCE_MS);
});
console.log(`NovaCopilot compliance agent watching ${DIR} (one call per ${DEBOUNCE_MS / 1000}s burst of edits, $0.02 per call)`);
