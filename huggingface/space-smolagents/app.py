# NovaCopilot Scope Demo: tunn Gradio-yta över NovaCopilots öppna MCP-server. Inget lagras här.
import json
import gradio as gr
from smolagents import ToolCollection

MCP_URL = "https://legal.exploreworldai.com/api/public/mcp-open?src=hf-smolagents"

SNIPPET = f'''from smolagents import ToolCollection, CodeAgent, InferenceClientModel

with ToolCollection.from_mcp({{"url": "{MCP_URL}", "transport": "streamable-http"}}, trust_remote_code=True) as tools:
    agent = CodeAgent(tools=[*tools.tools], model=InferenceClientModel())
    agent.run("Call scope_compliance_solution for AI recruitment screening in Germany, we need a receipt.")
'''

def scope(need, regulations, calls, receipt):
    args = {"need": need, "needs_receipt": bool(receipt), "expected_calls_per_month": int(calls or 0)}
    regs = [r.strip() for r in (regulations or "").split(",") if r.strip()]
    if regs:
        args["regulations"] = regs
    # Samma verktygslager som en smolagents-agent använder, utan språkmodell: svaret är deterministiskt.
    with ToolCollection.from_mcp({"url": MCP_URL, "transport": "streamable-http"}, trust_remote_code=True) as tc:
        tool = next(t for t in tc.tools if t.name == "scope_compliance_solution")
        out = tool(**args)
    try:
        data = json.loads(out) if isinstance(out, str) else out
    except Exception:
        data = {"raw": str(out)}
    return data

with gr.Blocks(title="NovaCopilot Scope Demo (smolagents)") as demo:
    gr.Markdown("# NovaCopilot Scope Demo\nDescribe a compliance need. NovaCopilot's free `scope_compliance_solution` tool returns a deterministic call chain, exact cost and open gaps, without buying anything. Source: NovaCopilot. Not legal advice.")
    need = gr.Textbox(value="AI recruitment screening in Germany, need a receipt for procurement", label="Need")
    regs = gr.Textbox(value="ai-act", label="Regulations (optional, comma separated: gdpr, ai-act, dora, nis2, mica, amlr)")
    calls = gr.Number(value=20, label="Expected calls per month", precision=0)
    rec = gr.Checkbox(value=True, label="Needs checkable receipt")
    out = gr.JSON(label="Plan from NovaCopilot")
    gr.Button("Scope my need").click(scope, [need, regs, calls, rec], out)
    gr.Markdown("### Use it in your own smolagents agent")
    gr.Code(SNIPPET, language="python")

if __name__ == "__main__":
    demo.launch()
