# NovaCopilot Python client

Client functions for deterministic NovaCopilot JSON answers. No runtime dependencies. Free lookups need no key.

```python
from nova import risk_agent, case_law_agent
print(risk_agent("gdpr")["objects"]["sanctions"]["count"])
print(case_law_agent("regulation-2016-679")["proof"])
```

Full documentation: https://github.com/NovaCopilot-legal/nova-open-agents
