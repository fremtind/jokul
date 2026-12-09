---
"@fremtind/jokul": minor
---

Logo er oppdatert til den nye merkevaren

`Logo` tegner nå det nye navnetrekket og det nye logosymbolet. Standardvarianten viser symbol og navnetrekk som før, `isSymbol` viser symbolet alene, og begge bruker viewboksene fra Figma, tett rundt grafikken (`0 0 384 50` og `0 0 133 68`). Sideforholdet er dermed endret: `<Logo />` går fra 4,84:1 til 7,68:1 og blir 37 % lavere ved uendret bredde. Komponenten setter fortsatt ingen `width` eller `height`, så konsumenter som styrer størrelsen med egen CSS må kontrollere at logoen fortsatt blir så stor som de vil ha den.

Props som ikke lenger har noen virkning er fjernet: `animated`, `centered` og `title`. Logoen har fortsatt det tilgjengelige navnet «Fremtind». Logostempelet `LogoStamp` og de seks tekst-path-komponentene er fjernet uten erstatning fordi de viser den gamle merkevaren.

Kjør `pnpm exec jokul codemod` for å fjerne de utgåtte propsene automatisk. Se [MIGRATION.md](https://github.com/fremtind/jokul/blob/main/packages/jokul/MIGRATION.md#jøkul-64) for detaljer.
