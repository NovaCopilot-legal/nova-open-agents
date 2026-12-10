# NovaCopilot Legal Verifier: thin Gradio shell over NovaCopilot's open MCP server.
# No data is stored here. Every answer comes live from legal.exploreworldai.com with its source receipt.
import hashlib, json
import gradio as gr
import requests

DEMO_URL = "https://legal.exploreworldai.com/api/public/mcp-open?src=huggingface-demo"
HEADERS = {"content-type": "application/json", "accept": "application/json, text/event-stream", "user-agent": "novacopilot-hf-space/1.0"}
MCP_JSON = json.dumps({"mcpServers": {"novacopilot-legal": {"type": "http", "url": "https://legal.exploreworldai.com/api/public/mcp-open?src=huggingface"}}}, indent=2)
ACTS = {"EU AI Act": "ai-act", "GDPR": "gdpr", "DORA": "dora", "NIS2": "nis2", "MiCA": "mica"}

def call(name, arguments):
    body = {"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": name, "arguments": arguments}}
    r = requests.post(DEMO_URL, headers=HEADERS, json=body, timeout=20)
    line = next((l[5:] for l in r.text.splitlines() if l.startswith("data:")), r.text)
    res = json.loads(line).get("result", {})
    return res.get("structuredContent") or json.loads(res.get("content", [{}])[0].get("text", "{}"))

def article(act_label, number):
    sc = call("article_question", {"act": ACTS[act_label], "article": str(number).strip(), "lang": "en"})
    answer = sc.get("spoken_answer", "")
    receipt = hashlib.sha256(answer.encode()).hexdigest() if answer else ""
    summary = f"**{sc.get('id', 'not_in_register')}**\n\n{answer}\n\nOfficial source: {sc.get('official_url', '')}\n\nanswer_sha256: `{receipt}`\n\nSource: NovaCopilot"
    return summary, sc

def search(query):
    return call("search_legal_sources", {"query": query})

with gr.Blocks(title="NovaCopilot Legal Verifier") as demo:
    gr.Markdown("# NovaCopilot Legal Verifier\nDeterministic, source verified answers for EU AI Act, GDPR, DORA, NIS2 and MiCA. "
                "**Build your own B2B SaaS on top of this API:** copy the MCP config below or get 50 free calls with `get_trial_key`. "
                "[Developer guide](https://legal.exploreworldai.com/en/developers/mcp?src=huggingface)")
    gr.Code(MCP_JSON, language="json", label="mcp.json")
    with gr.Tab("Article"):
        act = gr.Dropdown(list(ACTS), value="GDPR", label="Regulation")
        num = gr.Textbox(value="33", label="Article")
        out_md, out_json = gr.Markdown(), gr.JSON(label="Raw JSON")
        gr.Button("Ask NovaCopilot").click(article, [act, num], [out_md, out_json])
    with gr.Tab("Search"):
        q = gr.Textbox(value="EU AI Act article 50", label="Question")
        s_json = gr.JSON(label="Results")
        gr.Button("Search sources").click(search, q, s_json)

if __name__ == "__main__":
    demo.launch()
