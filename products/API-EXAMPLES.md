# API examples

The same copyable examples as on https://legal.exploreworldai.com/en/developers. Get a key and add funds at https://legal.exploreworldai.com/en/developers#balance. A 402 response means the balance is empty.

## Law Changes Feed

```bash
curl -H "x-partner-key: $NOVACOPILOT_API_KEY" \
  "https://legal.exploreworldai.com/api/public/v1/law-changes?since=2026-11-01&profile=ai,personal_data"
```

```javascript
const res = await fetch(
  "https://legal.exploreworldai.com/api/public/v1/law-changes?since=2026-11-01&profile=ai,personal_data",
  { headers: { "x-partner-key": process.env.NOVACOPILOT_API_KEY } }
);
if (res.status === 402) throw new Error("Add funds: https://legal.exploreworldai.com/en/developers#balance");
const data = await res.json();
```

## Decision-ready Answers

```bash
curl -H "x-partner-key: $NOVACOPILOT_API_KEY" \
  "https://legal.exploreworldai.com/api/public/v1/agent-answer/eu:gdpr:art-33?depth=brief"
```

```javascript
const res = await fetch(
  "https://legal.exploreworldai.com/api/public/v1/agent-answer/eu:gdpr:art-33?depth=brief",
  { headers: { "x-partner-key": process.env.NOVACOPILOT_API_KEY } }
);
if (res.status === 402) throw new Error("Add funds: https://legal.exploreworldai.com/en/developers#balance");
const data = await res.json();
```

## Compliance Obligations

```bash
curl -H "x-partner-key: $NOVACOPILOT_API_KEY" \
  "https://legal.exploreworldai.com/api/public/v1/compliance-chain?jurisdiction=eu&act=gdpr&role=personal"
```

```javascript
const res = await fetch(
  "https://legal.exploreworldai.com/api/public/v1/compliance-chain?jurisdiction=eu&act=gdpr&role=personal",
  { headers: { "x-partner-key": process.env.NOVACOPILOT_API_KEY } }
);
if (res.status === 402) throw new Error("Add funds: https://legal.exploreworldai.com/en/developers#balance");
const data = await res.json();
```

## Case Intelligence

```bash
curl -H "x-partner-key: $NOVACOPILOT_API_KEY" \
  "https://legal.exploreworldai.com/api/public/v1/case-complete/C-311-18"
```

```javascript
const res = await fetch(
  "https://legal.exploreworldai.com/api/public/v1/case-complete/C-311-18",
  { headers: { "x-partner-key": process.env.NOVACOPILOT_API_KEY } }
);
if (res.status === 402) throw new Error("Add funds: https://legal.exploreworldai.com/en/developers#balance");
const data = await res.json();
```

## Blueprint A: bring your own key, open source

Building a public developer tool or Cursor extension? Start from the Apache 2.0 open agents and MCP gateway. Each end user buys their own instant key from $5, so you carry no data cost.

```javascript
// Each user supplies their own NovaCopilot key
const key = process.env.NOVACOPILOT_API_KEY; // set by the end user
const res = await fetch("https://legal.exploreworldai.com/api/public/v1/agent-answer/eu:gdpr:art-33?depth=brief", { headers: { "x-partner-key": key } });
if (res.status === 402) console.log("Top up at https://legal.exploreworldai.com/en/developers#balance");
```

## Blueprint B: commercial SaaS on a schedule

Building a compliance app? Call the Law Changes Feed at $0.02 per request from a scheduled job and sell the result in your own dashboard at your own price. Example only: one call a day per customer is about $0.60 a month in API cost.

```javascript
// Runs once a day per customer profile
const res = await fetch("https://legal.exploreworldai.com/api/public/v1/law-changes?since=2026-11-01&profile=ai,personal_data", { headers: { "x-partner-key": process.env.NOVACOPILOT_API_KEY } });
const { matched, changes } = await res.json();
if (matched > 0) await saveToDashboard(changes);
```
