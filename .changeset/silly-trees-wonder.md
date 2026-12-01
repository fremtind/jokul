---
"@fremtind/jokul": minor
---

`uploadProgress` på `UploadedFile` er nå valgfri, slik at ukjent fremdrift kan uttrykkes ved å utelate verdien. `File` viser da en linje som glir frem og tilbake. `FileInput` setter fortsatt `uploadProgress: 0` på filer som legges til.
