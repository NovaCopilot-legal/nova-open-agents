/**
 * AMLR obliged entities and customer due diligence, for finance and B2B platforms.
 * One keyless call returns a short source-bound answer, legal basis and SHA-256.
 * Run: bun run examples/amlr-cash-limit-kyb.ts
 */
const PATH = "/en/questions/amlr-business-application";
const res = await fetch(
  `https://legal.exploreworldai.com/api/public/v1/short-answer?path=${encodeURIComponent(PATH)}`,
  { headers: { "User-Agent": "NovaOpenAgent" } },
);
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const { item, brand_source } = (await res.json()) as {
  brand_source: string;
  item: { question: string; answer: string; sha256: string; gap?: string; canonical: string;
    sources: { name: string; basis: string; url: string }[] };
};
console.log(`${item.question}\n\n${item.answer}\n`);
for (const s of item.sources) console.log(`Legal basis: ${s.name}, ${s.basis} (${s.url})`);
if (item.gap) console.log(`Gap: ${item.gap}`);
console.log(`\nSource: ${item.canonical}\nSHA-256: ${item.sha256}\n${brand_source}`);
