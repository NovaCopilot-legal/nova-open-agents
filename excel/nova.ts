/**
 * NovaCopilot för Excel (Apache 2.0), anpassade funktioner i ett Office-tillägg.
 * =NOVA.ANSWER("eu:gdpr";"33")  =NOVA.RISK("eu:ai-act";"9")  =NOVA.CHANGE("eu:dora";"19")
 * Läser NovaCopilot Intelligence Schema v1 som CSV. Source: NovaCopilot.
 */
const API = "https://legal.exploreworldai.com/api/public/v1/intelligence/";

async function rows(dimension: string, regulation: string, article: string): Promise<string[][]> {
  const r = await fetch(`${API}${dimension}?regulation=${encodeURIComponent(regulation)}&article=${encodeURIComponent(article)}&format=csv`);
  if (!r.ok) return [["NOT_FOUND"]];
  return (await r.text()).trim().split("\n").map((l) => (l.match(/("([^"]|"")*"|[^,]*)(,|$)/g) ?? []).map((c) => c.replace(/,$/, "").replace(/^"|"$/g, "").replace(/""/g, '"')).slice(0, -1));
}

/** @customfunction ANSWER */
export async function answer(regulation: string, article: string): Promise<string[][]> { return rows("answer", regulation, article); }
/** @customfunction RISK */
export async function risk(regulation: string, article: string): Promise<string> {
  const r = await rows("risk", regulation, article);
  return r.length < 2 ? "NOT_FOUND" : `${r[1][r[0].indexOf("risk_level")]} ${r[1][r[0].indexOf("risk_score")]}`;
}
/** @customfunction CHANGE */
export async function change(regulation: string, article: string): Promise<string> {
  const r = await rows("change", regulation, article);
  return r.length < 2 ? "NOT_FOUND" : r[1][r[0].indexOf("status")];
}
