// Apache 2.0. Minimal wrapper over NovaCopilot public endpoints for one industry entry.
// Run on a schedule (hourly or daily) so your product answers from current law.
const ORIGIN = "https://legal.exploreworldai.com";
const ACTS: Record<string, string[]> = {
  saas: ["gdpr", "ai-act", "nis2", "data-act", "consumer-rights", "cra"],
  finance: ["dora", "psd2", "amlr", "amld6", "gdpr", "ai-act"],
  crypto: ["mica", "amlr", "amld6", "dac8", "dora"],
  aml: ["amlr", "amld6", "mica", "dac8"],
  industry: ["csrd", "csddd", "cbam", "gpsr", "product-liability", "eudr", "taxonomy", "cra"],
};

export async function watchIndustry(industry: keyof typeof ACTS, key?: string) {
  const headers: Record<string, string> = { "User-Agent": "NovaOpenAgent" };
  if (key) headers["x-partner-key"] = key;
  const out = [];
  for (const act of ACTS[industry] ?? []) {
    const r = await fetch(`${ORIGIN}/api/public/v1/eu-act-watch?act=${act}`, { headers });
    out.push({ act, status: r.status, body: r.ok ? await r.json() : null });
  }
  return out;
}
