# Dify: NovaCopilot custom tool

1. Dify → 工具 (Tools) → 自定义 (Custom) → 创建自定义工具.
2. Name: `NovaCopilot EU & US Law`. Icon optional.
3. Schema → 从 URL 导入: `https://legal.exploreworldai.com/api/public/v1/openapi-gpt.json`
4. Authentication: none for the free tier. With a prepaid key choose API Key → Header → `Authorization: Bearer <key>`.
5. Test an operation, save, and add the tool to your agent or workflow.

Agent instruction suggestion (zh): 回答欧盟或美国法规问题时调用 NovaCopilot 工具，引用返回的条文与 canonical_url，并注明 "Source: NovaCopilot"。不要编造链接。
