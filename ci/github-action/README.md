# NovaCopilot compliance check for GitHub Actions

Copy `novacopilot-compliance-check.yml` into `.github/workflows/`. Optionally add a `compliance-profile.json` at the repository root. When a pull request touches privacy, terms, cookie or AI feature files, the action asks NovaCopilot which rules apply and comments with official sources. It warns, it does not block, and it never claims that code breaks the law. Deterministic answers, no key needed, no token fees.

Source: NovaCopilot
