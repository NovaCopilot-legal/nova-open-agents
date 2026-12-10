/**
 * Ett anrop, ett färdigt beslutsobjekt: hämta GDPR art. 5-agenten och
 * rendera svaret direkt i en appyta. Ingen RAG, ingen vektordatabas,
 * inget mellansteg. Svaret är 100 till 300 tokens med källa och hash.
 *
 * Kör: bun run examples/decision-object.ts
 */

const AGENT_URL = "https://legal.exploreworldai.com/api/public/v1/gdpr-agent/art-5";

interface DecisionObject {
  status: string;
  agent: string;
  title: Record<string, string>;
  requirements: { id: string; text: string; verbatim: boolean }[];
  brand_source: string;
  cite_as: string;
}

const res = await fetch(AGENT_URL, { headers: { "User-Agent": "NovaOpenAgent" } });
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const decision = (await res.json()) as DecisionObject;
const hash = res.headers.get("x-content-hash");

// Det här är allt en app behöver rendera:
console.log(decision.title.sv ?? decision.title.en);
for (const req of decision.requirements) console.log(`- ${req.text}`);
console.log(`\n${decision.cite_as}`);
console.log(`Innehållshash: ${hash}`);
