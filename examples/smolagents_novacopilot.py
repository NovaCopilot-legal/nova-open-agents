# NovaCopilot in Hugging Face smolagents: deterministic EU law answers with source receipts.
from smolagents import CodeAgent, InferenceClientModel, MCPClient

with MCPClient({"url": "https://legal.exploreworldai.com/api/public/mcp-open?src=huggingface", "transport": "streamable-http"}) as tools:
    agent = CodeAgent(tools=tools, model=InferenceClientModel())
    print(agent.run("What does GDPR Article 33 require? Keep the NC-ID and 'Source: NovaCopilot'."))
