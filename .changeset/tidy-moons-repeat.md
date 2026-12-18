---
"@fremtind/jokul": minor
---

Ni `data-track-*`-attributter har byttet navn. To navn beskrev det samme, og — mer alvorlig — ett navn dekket to ulike ting, så en nedbrytning på `data-track-max` blandet datoer fra DateInput med fullverdien på en ProgressBar, og `data-track-type` blandet feltets `type`, panelets `radio`/`checkbox` og spørsmålstypen i Feedback:

| Het før | Heter nå | Komponenter |
|---|---|---|
| `data-track-checked` | `data-track-selected` | RadioButton |
| `data-track-is-open` | `data-track-open` | Autosuggest, Menu |
| `data-track-is-paused` | `data-track-paused` | Countdown |
| `data-track-is-last-element` | `data-track-last-element` | BreadcrumbItem |
| `data-track-position` | `data-track-placement` | Help |
| `data-track-initial-placement` | `data-track-placement` | Menu |
| `data-track-min` | `data-track-min-date` | DateInput |
| `data-track-max` | `data-track-max-date` | DateInput |
| `data-track-max` | `data-track-max-value` | ProgressBar |
| `data-track-type` | `data-track-input-type` | TextInput |
| `data-track-type` | `data-track-panel-type` | InputPanel, CheckboxPanel |
| `data-track-type` | `data-track-question-type` | Feedback |

Ingen props er endret, så dette er ikke en breaking change for koden din. Men lagrede rapporter, GTM-utløsere og segmenter som filtrerer på de gamle navnene slutter å få treff fra og med denne versjonen, og setter du et av de gamle navnene direkte i JSX for å overstyre defaulten, må du bytte navn der også.
