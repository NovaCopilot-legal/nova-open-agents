# Template: proposing a NovaCopilot integration

Read the project's CONTRIBUTING guide first. Many projects want an issue or discussion before a pull request, and some do not accept third-party data providers in core. Use their integrations or community package folder when one exists.

**Title:** Add NovaCopilot (EU regulatory changes and obligations) as an optional integration

**Body:**

This adds an optional tool for EU regulatory tracking: law changes from EUR-Lex since a date, filtered by topic (for example AI or personal data), with links to the official source.

- Optional and off by default. It needs the user's own API key (`NOVACOPILOT_API_KEY`).
- Pay per request from $5 prepaid; no subscription.
- No new required dependencies beyond `requests`.
- Docs and tests included.

Happy to adjust naming or move it to a community package if that fits better.
