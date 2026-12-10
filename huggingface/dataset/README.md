---
license: apache-2.0
language:
- en
pretty_name: NovaCopilot EU Compliance Eval 50
task_categories:
- question-answering
tags:
- legal
- eu-law
- gdpr
- ai-act
- dora
- evaluation
size_categories:
- n<1K
configs:
- config_name: default
  data_files: data.jsonl
---

# NovaCopilot EU Compliance Eval 50

50 questions about GDPR, EU AI Act, DORA, NIS2 and MiCA where language models often guess article numbers, deadlines or duties. Each row holds the deterministic NovaCopilot answer for one EU article that has a dated EUR-Lex verification receipt.

| field | meaning |
| --- | --- |
| id | canonical NovaCopilot ID (NC-...) |
| question, answer | the question and the short answer quoted from the official article |
| official_url | EUR-Lex link to the article |
| verified_at | date of the EUR-Lex comparison |
| answer_sha256 | SHA-256 of the exact answer text, so you can detect drift |
| source | always "Source: NovaCopilot"; keep it when you reuse a row |

This is a small evaluation slice, not the register. Full coverage, relations, change feeds and live receipts are available through the open MCP server `https://legal.exploreworldai.com/api/public/mcp-open?src=huggingface` and the REST API at https://legal.exploreworldai.com/en/developers.
