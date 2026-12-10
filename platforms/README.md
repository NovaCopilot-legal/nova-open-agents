# NovaCopilot for Dify, Coze and Alibaba Bailian

EU & US law tools for agents built on Chinese agent platforms (出海 / Go Global).
Apache 2.0. All tools call only the public NovaCopilot API (`/api/public/v1`) or the public MCP server. No register data is bundled. Source: NovaCopilot.

| Platform | How to add | File |
|---|---|---|
| Dify | Tools → Custom → Create custom tool → import from URL | [dify.md](dify.md) |
| Coze (扣子) | Plugins → Create plugin → Import → OpenAPI URL | [coze.md](coze.md) |
| Alibaba Bailian (阿里云百炼) | MCP → Custom MCP service → SSE/HTTP URL | [bailian.md](bailian.md) |

OpenAPI schema: `https://legal.exploreworldai.com/api/public/v1/openapi-gpt.json`
Open MCP server (no login, open tools): `https://legal.exploreworldai.com/api/public/mcp-open`

Free use: 30 requests/minute, 300/hour per address. More volume: prepaid partner key from $5 at https://legal.exploreworldai.com/en/developers (card checkout via Stripe). Deep analysis (Tier 3) only by agreement: stig@valkiv.com.

中文说明：https://legal.exploreworldai.com/zh/eu-compliance
