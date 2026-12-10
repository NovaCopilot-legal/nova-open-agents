# Alibaba Cloud Bailian (阿里云百炼): NovaCopilot MCP

1. Bailian console → MCP → 自定义服务 (Custom MCP service) → create.
2. Type: HTTP (Streamable HTTP). URL: `https://legal.exploreworldai.com/api/public/mcp-open`
3. Optional header for a prepaid key: `Authorization: Bearer <key>`.
4. Attach the service to your agent application and enable the tools you need.

If your Bailian region prefers OpenAPI tools, import `https://legal.exploreworldai.com/api/public/v1/openapi-gpt.json` as a custom plugin instead.
