---
"@fremtind/jokul": minor
---

Publiserer JSON-skjemaene for tema på `@fremtind/jokul/theme/schema/*`

Skjemaene lå bare i kildetreet og kunne derfor ikke brukes av konsumenter. Nå kan temaer valideres mot skjemaene uten å lese fra Jøkuls kildetre. Skjemaene er en offentlig kontrakt som serveres videre fra dokumentasjonsportalen, og de hører derfor sammen med `@fremtind/jokul/theme`, som eksponerer typene og valideringen for samme filformat.
