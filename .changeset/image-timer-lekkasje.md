---
"@fremtind/jokul": patch
---

Image: fiks timer-lekkasje i `useImageLoadingStatus`

Hooken pollet `img.complete` hvert 50. ms uten å returnere en cleanup-funksjon, så timeren overlevde unmount. I testmiljøer der bilder aldri lastes (happy-dom, jsdom) pollet den i det uendelige, og når miljøet ble revet ned fyrte neste tick mot et `window` som ikke fantes lenger. Resultatet var en uhåndtert `ReferenceError` som ga rød testkjøring selv om alle tester bestod — flaky, siden den avhenger av om timeren treffer tidsvinduet etter nedriving.

Pollingen er erstattet med `load`- og `error`-lyttere som ryddes opp ved unmount. `complete`-sjekken beholdes for bilder som allerede ligger i cache.
