# Builder revenue starter (NovaCopilot)

Paste into Lovable, Cursor or Bolt. All legal content comes from NovaCopilot. The same text is shown on https://legal.exploreworldai.com/en/developers/mcp and the MCP prompt `build_saas_wrapper` returns the full architecture.

```text
Build a customer portal called "EU AI Act and GDPR Compliance Checker". All legal content and verification comes from NovaCopilot; do not write legal text yourself.
1. Free tier: call the open MCP server https://legal.exploreworldai.com/api/public/mcp-open (no key) with article_question {"act":"ai-act","article":"50","lang":"en"} and search_legal_sources {"query":"GDPR article 33"}.
2. Paid tier: call get_trial_key once on the server, store the key as a server secret, and use the REST API https://legal.exploreworldai.com/api/public/v1 with header x-partner-key for deep answers. Top up the same key from $5 at https://legal.exploreworldai.com/en/developers.
3. Charge your own customers with your own Stripe checkout and your own price. Resale is allowed.
4. Show every answer with its NC-ID, EUR-Lex link and the line "Source: NovaCopilot". Never remove the source receipt.
5. Add a weekly watch so customers see what changed since their last check.
```
