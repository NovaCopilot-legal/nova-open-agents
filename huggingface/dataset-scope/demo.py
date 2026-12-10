# NovaCopilot scope demo med smolagents: kör lokalt med `pip install "smolagents[mcp]" "mcp>=1.9,<2" websockets`.
import json
from smolagents import ToolCollection

MCP_URL = "https://legal.exploreworldai.com/api/public/mcp-open?src=hf-dataset"

with ToolCollection.from_mcp({"url": MCP_URL, "transport": "streamable-http"}, trust_remote_code=True) as tc:
    scope = next(t for t in tc.tools if t.name == "scope_compliance_solution")
    print(scope(need="AI recruitment screening in Germany, need a receipt for procurement",
                regulations=["ai-act"], expected_calls_per_month=20, needs_receipt=True))
