---
"@fremtind/jokul": patch
---

Fontstørrelsene er nå relative (`rem`) i stedet for absolutte (`px`). Brukere som skrudde opp tekststørrelsen i nettleseren eller operativsystemet fikk større avstander uten at teksten vokste, fordi spacing-tokenene allerede var relative. Ved standard rot-fontstørrelse på 16px rendres alt nøyaktig som før. Setter appen din en annen rot-fontstørrelse enn 16px (for eksempel `html { font-size: 62.5% }`), vil teksten nå følge den — da må verdien justeres.
