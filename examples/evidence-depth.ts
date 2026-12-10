/**
 * NovaCopilot Evidence Graph: more calls, better answers.
 * Apache 2.0. Calls only the public /api/public/v1 endpoint.
 *
 *   npx tsx evidence-depth.ts "statute:regulation-2016-679-eu#art-32"
 *   NOVA_KEY=... npx tsx evidence-depth.ts ...   (step 3: the relations themselves)
 *
 * Step 1: counts per relation type.  Step 2: three ready questions, one call each.
 * Step 3: with a key, the judgments, decisions and authorities behind each count.
 */
const API = "https://legal.exploreworldai.com/api/public/v1/evidence-graph";
const object = process.argv[2] ?? "statute:regulation-2016-679-eu#art-32";
const key = process.env.NOVA_KEY;
const headers: Record<string, string> = { "User-Agent": "NovaOpenAgent", ...(key ? { "x-partner-key": key } : {}) };

async function call(q?: string) {
  const url = `${API}?object=${encodeURIComponent(object)}${q ? `&question=${q}` : ""}`;
  return (await fetch(url, { headers })).json();
}

const base = await call();
console.log(`Step 1  ${object}: ${base.counts?.total ?? 0} confirmed relations, graph ${base.graph_version}`);
for (const q of ["sanction", "change", "precedent"]) {
  const r = await call(q);
  console.log(`Step 2  ${r.answer?.title}\n        ${r.answer?.answer}`);
  if (r.relations) console.log(`Step 3  ${r.relations_returned} relations, e.g. ${r.relations[0]?.url ?? "none"}`);
  else console.log(`Step 3  ${r.relations_available ?? 0} relations behind this answer. Key: ${r.access?.purchase}`);
}
console.log("Source: NovaCopilot");
