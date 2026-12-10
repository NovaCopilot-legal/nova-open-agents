# NovaCopilot compliance gate (CI)

Apache 2.0. Calls only public NovaCopilot endpoints on `https://legal.exploreworldai.com`.

1. Commit `compliance-profile.json` (sector, country, markets, use_cases, role, employees, revenue).
2. Commit `compliance-baseline.json` with the `topic_hashes` from your first run.
3. On every release the workflow calls `POST /api/public/v1/compliance-drift`.
   - HTTP 304: nothing changed for your profile.
   - HTTP 200 with `changed: true`: the job fails and lists `changed_topics`; review them, then refresh the baseline.

Deterministic: the same profile and register always give the same `matrix_sha256`. Not legal advice. Source: NovaCopilot.
