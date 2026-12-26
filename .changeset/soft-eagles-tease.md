---
"@fremtind/jokul": minor
---

Ny eksport `TRACKING_ATTRIBUTES` fra `@fremtind/jokul/metadata`: navnene på alle `data-track-*`-attributtene komponentene setter i DOM-en.

Mixpanel fanger ikke `data-*`-attributter av seg selv — de må navngis eksplisitt i `capture_extra_attrs`, og det finnes ingen wildcard. `TRACKING.md` hevdet det motsatte, så team som fulgte oppskriften der har fått klikk-events uten et eneste `data-track-*`-spor av hvilken komponent som ble klikket. Dokumentasjonen er rettet, og viser nå riktig oppsett:

```diff
-mixpanel.init(TOKEN, { autocapture: true });
+import { TRACKING_ATTRIBUTES } from "@fremtind/jokul/metadata";
+
+mixpanel.init(TOKEN, {
+    autocapture: { capture_extra_attrs: TRACKING_ATTRIBUTES },
+});
```

`TRACKING.md` har også fått en oppslagstabell som forklarer hva hvert enkelt attributt måler, sortert på attributtnavn, til bruk når du sitter med et event i analyseverktøyet og lurer på hva det betyr.
