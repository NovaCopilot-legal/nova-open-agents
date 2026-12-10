"""Ett anrop, ett färdigt beslutsobjekt: hämta GDPR art. 5-agenten och
rendera svaret direkt i en appyta. Ingen RAG, ingen vektordatabas,
inget mellansteg. Svaret är 100 till 300 tokens med källa och hash.

Kör: python3 examples/decision_object.py
"""

import json
import urllib.request

AGENT_URL = "https://legal.exploreworldai.com/api/public/v1/gdpr-agent/art-5"

req = urllib.request.Request(AGENT_URL, headers={"User-Agent": "NovaOpenAgent"})
with urllib.request.urlopen(req) as res:
    decision = json.loads(res.read())
    content_hash = res.headers.get("x-content-hash")

# Det här är allt en app behöver rendera:
print(decision["title"].get("sv") or decision["title"].get("en"))
for requirement in decision["requirements"]:
    print(f"- {requirement['text']}")
print(f"\n{decision['cite_as']}")
print(f"Innehållshash: {content_hash}")
