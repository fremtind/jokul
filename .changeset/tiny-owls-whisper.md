---
"@fremtind/jokul": patch
---

Retter `[object Object]` i `data-track-label` og `data-track-id`. Bare `string` og `number` brukes nå som standardverdi. For React-elementer og arrayer må attributtene settes selv ved behov. Eksisterende overstyringer fungerer som før.
