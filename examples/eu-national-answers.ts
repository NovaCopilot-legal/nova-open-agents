/** Sex länders källbundna exempel via befintliga offentliga adresser. */
const origin = "https://legal.exploreworldai.com";
const examples = [
  { country: "de", id: "gdpr-security" },
  { country: "fr", id: "gdpr-security" },
  { country: "it", id: "gdpr-legal-basis" },
  { country: "ie", id: "gdpr-breach" },
  { country: "es", id: "gdpr-legal-basis" },
  { country: "nl", id: "gdpr-customer-information" },
] as const;

for (const example of examples) {
  for (const type of ["answer", "decision", "action"] as const) {
    const url = new URL(`/api/public/v1/answer-kit/${example.id}`, origin);
    url.search = new URLSearchParams({ country: example.country, type, lang: "en" }).toString();
    const response = await fetch(url, { headers: { "User-Agent": "NovaOpenAgent/1.3.0", Accept: "application/json" } });
    if (!response.ok) throw new Error(`Answer Kit: ${response.status}`);
    console.log(JSON.stringify({ country: example.country, type, answer: await response.json() }));
  }
}
export {};