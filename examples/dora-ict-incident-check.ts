/**
 * DORA art. 17 to 19: major ICT incident reporting, for banks and insurers.
 * One keyless call returns source-bound requirements and a SHA-256 hash.
 * Run: bun run examples/dora-ict-incident-check.ts
 */
const URL_ = "https://legal.exploreworldai.com/api/public/v1/dora-agent/art-17-19";
const res = await fetch(URL_, { headers: { "User-Agent": "NovaOpenAgent" } });
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const d = (await res.json()) as {
  title: string; hash: string; brand_source: string; canonical: string;
  requirements: { provision: string; title: string }[];
  not_covered?: Record<string, string>;
};
console.log(d.title);
for (const r of d.requirements) console.log(`- ${r.provision}: ${r.title}`);
for (const gap of Object.values(d.not_covered ?? {})) console.log(`Gap: ${gap}`);
console.log(`\nSource: ${d.canonical}\nSHA-256: ${d.hash}\n${d.brand_source}`);
