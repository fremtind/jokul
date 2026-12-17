---
"@fremtind/stylelint-config-jkl": minor
---

Ny regel som hindrer at fontstørrelsen settes på `html` eller `:root`. Jøkul tolker rot-fontstørrelsen som tekststørrelsen brukeren selv har valgt i nettleseren eller operativsystemet, og skalerer både tekst og avstander etter den. En overstyring der — for eksempel det utbredte `html { font-size: 62.5% }` — låser den tolkningen til en annen verdi enn brukeren bad om. Regelen treffer bare selektorer som peker på rot-elementet selv, så `html body { font-size: … }` og liknende er fortsatt lov.
