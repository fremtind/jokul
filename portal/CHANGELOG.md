# portal

## 1.10.0-next.9

### Minor Changes

- 20ad7ad: Legger til mulighet for å slippe en temafil inn i temabyggeren for å laste inn temaet for redigering.
- 8ee8119: Legger til mulighet for å lenke til et tema i temabyggeren, slik at man enklere kan fortsette redigering av et tidligere påbegynt tema.

### Patch Changes

- f07b629: Legg til font for Fana Sparebank i Temabyggeren
- Updated dependencies [c801bb3]
- Updated dependencies [59dce14]
- Updated dependencies [a9796f3]
- Updated dependencies [ec41083]
- Updated dependencies [1132572]
- Updated dependencies [7a35a23]
- Updated dependencies [23601a5]
- Updated dependencies [1c88bec]
- Updated dependencies [1e66e7e]
  - @fremtind/jokul@6.1.0-next.9

## 1.10.0-next.8

### Minor Changes

- 63c3e06: Legger til angre og gjør om i temabyggeren. Skriving og fargevalg samles i egne angresteg, og funksjonen kan brukes med Cmd/Ctrl+Z, Shift+Cmd/Ctrl+Z og Ctrl+Y.

### Patch Changes

- 2569d1e: Legger til funksjonalitet for å laste ned tema i temabyggeren.

  Tidligere ble det åpnet en e-post med temaet som innhold, nå blir det lastet ned som en JSON-fil. Deling av forhåndsvisning fungerer som tidligere.

- f7f3eec: Eksponer schema for Jøkul-tokens fra portalen
- 832012f: Flytt kontroller for forhåndsvisning av tema i Temabyggeren til utenfor forhåndsvisningen.
- 2043a20: Fjerner kontrastkrav for `background.contrast` mot de andre bakgrunnsfargene, ettersom bruksområdene er snevret inn.
- 8953bba: Hent funksjonalitet for å generere farger fra Jøkul i stedet for å ha koden i portalen.
- 358f0d9: Vis antall kontrastpar med feil som `NotificationBadge` på fanen for fargekombinasjoner i temabyggeren.
- 3ac8e9f: Oppdater Temabyggeren til å bruke formatet definert i Jøkul
- Updated dependencies [8f8b7e9]
- Updated dependencies [baa326e]
- Updated dependencies [7ea45b4]
- Updated dependencies [753c1a2]
- Updated dependencies [4e31774]
- Updated dependencies [3d485a5]
- Updated dependencies [8371c39]
- Updated dependencies [7e7752a]
- Updated dependencies [6bb3b59]
- Updated dependencies [a65854a]
- Updated dependencies [998930a]
- Updated dependencies [3004e73]
- Updated dependencies [0b926fd]
- Updated dependencies [9743f85]
- Updated dependencies [269b05b]
- Updated dependencies [892ba3b]
- Updated dependencies [1f45686]
- Updated dependencies [4c71001]
- Updated dependencies [7531874]
- Updated dependencies [c1b0764]
- Updated dependencies [8a399db]
- Updated dependencies [87d3809]
- Updated dependencies [d32ed06]
- Updated dependencies [bfabe10]
  - @fremtind/jokul@6.1.0-next.8

## 1.10.0-next.7

### Patch Changes

- Updated dependencies [912e318]
- Updated dependencies [ccec153]
- Updated dependencies [ed4156a]
- Updated dependencies [1a558bb]
- Updated dependencies [6b0e30f]
- Updated dependencies [b5938f7]
- Updated dependencies [577c3e2]
- Updated dependencies [e5e03ba]
  - @fremtind/jokul@6.1.0-next.7

## 1.10.0-next.6

### Patch Changes

- 23b76f2: Fjerner ubrukt `dompurify` fra portalen og sørger for at Sanitys transitive avhengighet til `dompurify` bruker minst versjon 3.4.17. Se [Dependabot-varsel 630](https://github.com/fremtind/jokul/security/dependabot/630).
- Updated dependencies [150fbcb]
  - @fremtind/jokul@6.1.0-next.6

## 1.10.0-next.5

### Patch Changes

- Updated dependencies [744246c]
- Updated dependencies [c2f6686]
- Updated dependencies [864d1ae]
- Updated dependencies [ac6a4cd]
- Updated dependencies [f71a726]
- Updated dependencies [e266ece]
- Updated dependencies [4b6bac6]
- Updated dependencies [5fdaf7b]
- Updated dependencies [a5a491b]
- Updated dependencies [2b4c0e1]
- Updated dependencies [875fcdf]
- Updated dependencies [2692dd4]
- Updated dependencies [14dbf4c]
- Updated dependencies [38833ae]
- Updated dependencies [443d17e]
- Updated dependencies [6a8cdfd]
- Updated dependencies [e9a1f0d]
- Updated dependencies [71dfa3a]
  - @fremtind/jokul@6.1.0-next.5

## 1.10.0-next.4

### Minor Changes

- a2f295a: Oppdaterer Sanity-stacken til nyeste versjon

  Dette lar oss integrere studioet for portalen bedre inn i Sanity sitt dashboard, og låser opp flere muligheter for tilgangsstyring.

### Patch Changes

- Updated dependencies [a1fbef4]
- Updated dependencies [de98073]
- Updated dependencies [0d72086]
- Updated dependencies [243375d]
  - @fremtind/jokul@6.1.0-next.4

## 1.10.0-next.3

### Patch Changes

- Updated dependencies [1edace8]
- Updated dependencies [232de1b]
  - @fremtind/jokul@6.1.0-next.3

## 1.10.0-next.2

### Patch Changes

- Updated dependencies [b3e5ba1]
  - @fremtind/jokul@6.1.0-next.2

## 1.10.0-next.1

### Minor Changes

- a82bc00: Forenkler hvordan Storybook-eksempler opprettes og brukes i Sanity.

### Patch Changes

- Updated dependencies [a79e5ba]
  - @fremtind/jokul@6.1.0-next.1

## 1.9.1-next.0

### Patch Changes

- Updated dependencies [311f622]
- Updated dependencies [e2712d1]
  - @fremtind/jokul@6.1.0-next.0

## 1.11.3

### Patch Changes

- 8497a59: Lar mønsteroversikten følge samme oppsett som blogg og release notes, uten bilder, filter eller visningsmeny.
- 7141fc4: Viser datoer for publisering og endring av artikler som relativt til nå, for eksempel "Oppdatert for 2 uker siden".

## 1.11.2

### Patch Changes

- ebdf647: Legger bildene i komponentoversikten lengst ned i kortene så de blir visuelt alignet.
- e910ae9: Fjerner warnings i konsollen ved å gi ikonknapper tilgjengelige navn og riktig ekspandert tilstand.
- Updated dependencies [559db6c]
  - @fremtind/jokul@5.4.2

## 1.11.1

### Patch Changes

- ebbdcdd: Fikser en feil der assets for noen stories ikke ble med i Docker-imaget til portalen, slik at bygget feilet.
- 02f95d0: Legger til tracking av klikk på innholdsfortegnelsen på komponentsidene i portalen
- Updated dependencies [3e16ff3]
  - @fremtind/jokul@5.4.1

## 1.11.0

### Minor Changes

- 770d4c4: Legger til feedback block
- 4378f55: Legg til tracking av ulike interaksjoner i portalen.
- 406efc1: Sett opp redirects til Storybook, Figma og GitHub. Storybook og GitHub lenkene har også mulighet for å sende brukerne til en relevant versjon av Jøkul dersom de er på en eldre versjon. Figma lenken vil gå til bibliotek-mappa fordi det er litt annerledes distribusjonsmetode der.
- 1eef09a: Legger til egne kortbilder for lys og mørk modus i portalen.

### Patch Changes

- Updated dependencies [e11f9e1]
- Updated dependencies [af52ad7]
- Updated dependencies [9821f6e]
- Updated dependencies [d977c8f]
  - @fremtind/jokul@5.4.0

## 1.10.0

### Minor Changes

- b06d9ac: Legger til feedback block
- bd9876a: Legg til tracking av ulike interaksjoner i portalen.

### Patch Changes

- Updated dependencies [70f488e]
  - @fremtind/jokul@5.3.1

## 1.9.0

### Minor Changes

- 9917b4c: Legger til feedback block
- 5323f3c: Storybook-stories hentes nå fra den publiserte Storybook-en på GitHub Pages i stedet for en lokal fil. I Sanity Studio kan redaktører velge hvilken versjon av Jøkul de vil hente stories fra – enten siste stabile versjon, prereleases, eldre vedlikeholdte versjoner, eller en lokal Storybook-instans under utvikling. Stories-visningen i portalen er oppdatert til å bruke samme versjonsstyrte API.

  Siden portalen ikke lenger bundler Storybook i Docker-bygget, er Dockerfile forenklet betraktelig: Express-proxyen, prosessmanageren og tilhørende avhengigheter er fjernet, og Next standalone-serveren eksponeres direkte.

- 0493a60: Legg til tracking av ulike interaksjoner i portalen.
- 016aeb7: Sett opp redirects til Storybook, Figma og GitHub. Storybook og GitHub lenkene har også mulighet for å sende brukerne til en relevant versjon av Jøkul dersom de er på en eldre versjon. Figma lenken vil gå til bibliotek-mappa fordi det er litt annerledes distribusjonsmetode der.
- 09f6c7d: Legger til egne kortbilder for lys og mørk modus i portalen.

### Patch Changes

- 9a07930: Lar mønsteroversikten følge samme oppsett som blogg og release notes, uten bilder, filter eller visningsmeny.
- c305add: Legger bildene i komponentoversikten lengst ned i kortene så de blir visuelt alignet.
- 1995c1d: Fikser en feil der assets for noen stories ikke ble med i Docker-imaget til portalen, slik at bygget feilet.
- 199316f: Legger til tracking av klikk på innholdsfortegnelsen på komponentsidene i portalen
- c2a41b3: Fjerner warnings i konsollen ved å gi ikonknapper tilgjengelige navn og riktig ekspandert tilstand.
- 3af7985: Viser datoer for publisering og endring av artikler som relativt til nå, for eksempel "Oppdatert for 2 uker siden".
- Updated dependencies [d913d30]
- Updated dependencies [797512d]
- Updated dependencies [495a6a0]
- Updated dependencies [51aa54a]
- Updated dependencies [a8f60aa]
- Updated dependencies [797512d]
- Updated dependencies [1defd0b]
- Updated dependencies [01d51c4]
- Updated dependencies [a4d5c7e]
- Updated dependencies [797512d]
- Updated dependencies [0a1f58e]
- Updated dependencies [1e1a0e0]
- Updated dependencies [fd1526e]
- Updated dependencies [636b747]
- Updated dependencies [79419a8]
- Updated dependencies [d9d0a41]
- Updated dependencies [797512d]
- Updated dependencies [b8e524b]
  - @fremtind/jokul@6.0.0

## 1.9.0-next.5

### Patch Changes

- 9a07930: Lar mønsteroversikten følge samme oppsett som blogg og release notes, uten bilder, filter eller visningsmeny.
- 3af7985: Viser datoer for publisering og endring av artikler som relativt til nå, for eksempel "Oppdatert for 2 uker siden".
- Updated dependencies [a8f60aa]
  - @fremtind/jokul@6.0.0-next.5

## 1.9.0-next.4

### Patch Changes

- c305add: Legger bildene i komponentoversikten lengst ned i kortene så de blir visuelt alignet.
- 1995c1d: Fikser en feil der assets for noen stories ikke ble med i Docker-imaget til portalen, slik at bygget feilet.
- 199316f: Legger til tracking av klikk på innholdsfortegnelsen på komponentsidene i portalen
- c2a41b3: Fjerner warnings i konsollen ved å gi ikonknapper tilgjengelige navn og riktig ekspandert tilstand.
- Updated dependencies [0a1f58e]
- Updated dependencies [1e1a0e0]
- Updated dependencies [79419a8]
  - @fremtind/jokul@6.0.0-next.4

## 1.9.0-next.3

### Minor Changes

- 016aeb7: Sett opp redirects til Storybook, Figma og GitHub. Storybook og GitHub lenkene har også mulighet for å sende brukerne til en relevant versjon av Jøkul dersom de er på en eldre versjon. Figma lenken vil gå til bibliotek-mappa fordi det er litt annerledes distribusjonsmetode der.
- 09f6c7d: Legger til egne kortbilder for lys og mørk modus i portalen.

### Patch Changes

- Updated dependencies [495a6a0]
- Updated dependencies [51aa54a]
- Updated dependencies [1defd0b]
- Updated dependencies [a4d5c7e]
  - @fremtind/jokul@6.0.0-next.3

## 1.9.0-next.2

### Minor Changes

- 9917b4c: Legger til feedback block
- 0493a60: Legg til tracking av ulike interaksjoner i portalen.

### Patch Changes

- Updated dependencies [01d51c4]
  - @fremtind/jokul@6.0.0-next.2

## 1.9.0-next.1

### Minor Changes

- 5323f3c: Storybook-stories hentes nå fra den publiserte Storybook-en på GitHub Pages i stedet for en lokal fil. I Sanity Studio kan redaktører velge hvilken versjon av Jøkul de vil hente stories fra – enten siste stabile versjon, prereleases, eldre vedlikeholdte versjoner, eller en lokal Storybook-instans under utvikling. Stories-visningen i portalen er oppdatert til å bruke samme versjonsstyrte API.
- 81c4f97: Storybook-stories hentes nå fra den publiserte Storybook-en på GitHub Pages i stedet for en lokal fil. I Sanity Studio kan redaktører velge hvilken versjon av Jøkul de vil hente stories fra – enten siste stabile versjon, prereleases, eldre vedlikeholdte versjoner, eller en lokal Storybook-instans under utvikling. Stories-visningen i portalen er oppdatert til å bruke samme versjonsstyrte API.

  Siden portalen ikke lenger bundler Storybook i Docker-bygget, er Dockerfile forenklet betraktelig: Express-proxyen, prosessmanageren og tilhørende avhengigheter er fjernet, og Next standalone-serveren eksponeres direkte.

### Patch Changes

- Updated dependencies [fd1526e]
- Updated dependencies [d9d0a41]
- Updated dependencies [b8e524b]
  - @fremtind/jokul@6.0.0-next.1

## 1.8.1-next.0

### Patch Changes

- Updated dependencies [d913d30]
- Updated dependencies [797512d]
- Updated dependencies [797512d]
- Updated dependencies [797512d]
- Updated dependencies [636b747]
- Updated dependencies [797512d]
  - @fremtind/jokul@6.0.0-next.0
- Updated dependencies [f202127]
  - @fremtind/jokul@5.3.0

## 1.8.0

### Minor Changes

- 39128c1: Bytt til `standalone`-modus for Next.js og trim ned mengden filer som blir med i containeren når vi bygger for release av portalen.

### Patch Changes

- ebc010c: Oppdaterer `sharp` for å lukke et sikkerhetshull
- a632bf4: Oppdaterer temabyggeren slik at innsendingen inkluderer fonttokens sammen med fargetokens.
- 4010fb4: Fikser en feil der man kom til en tom side når man avsluttet draft mode for forhåndsvisning av Sanity-innhold.
- 9bd39b3: Sikkerhetsoppdateringer av avhengigheter
- 088664b: Flere sikkerhetsoppdateringer: overstyrer versjoner av pakker med kjente sikkerhetshull.
- Updated dependencies [66abaa9]
- Updated dependencies [51acfbd]
- Updated dependencies [81bc34f]
- Updated dependencies [81bc34f]
- Updated dependencies [9bd39b3]
- Updated dependencies [088664b]
- Updated dependencies [f3c7329]
  - @fremtind/jokul@5.2.3

## 1.7.9

### Patch Changes

- Updated dependencies [c153cd7]
  - @fremtind/jokul@5.2.2

## 1.7.8

### Patch Changes

- Updated dependencies [3457a9f]
- Updated dependencies [419130a]
  - @fremtind/jokul@5.2.1

## 1.7.7

### Patch Changes

- 7d28797: Holder colorpickeren i temabyggeren på linje med tekstfeltet også når feltet viser feilmelding.
- 0dee705: Flytter innsending til fargesteget i temabyggeren, legger til modal for intern deling av forhåndsvisningslenke, og fjerner innsending fra forhåndsvisningssiden.
- Updated dependencies [092abb9]
- Updated dependencies [95cf07a]
- Updated dependencies [4f47176]
- Updated dependencies [90e7062]
- Updated dependencies [f47ad11]
- Updated dependencies [997c560]
  - @fremtind/jokul@5.2.0

## 1.7.6

### Patch Changes

- a8299a4: Oppdaterer lenketeksten i komponentvisningen i temabyggeren.
- 61c1fa0: Legger til rette for delbar forhåndsvisningslenke i temabyggeren.
- ad98e4d: Flytter temabyggerens stories til en egen mappe og legger til en ny kontrast-story. Oppdaterer også temabyggerens forhåndsvisning til å bruke overblikk-storyen fra den nye plasseringen.
- 951772f: Oppdaterer hjelpetekstene for fargeroller i temabyggerens redigeringssteg.
- 920e2f2: Samler definisjonen av fargetemaer i temabyggeren, slik at `ColorScheme` og `COLOR_SCHEMES` har samme kilde.
- 409e912: Bruker `EditableLightDarkPalette` som fargetoken-type i temabyggeren.
- 9d8982d: Styrer åpent ExpandablePanel i temabyggeren med kontrollert state.
- 87fc574: Legger til visning av fargekombinasjoner og eventuelle feilende kontrastkrav i temabyggeren
- 0ccbac6: Oppdaterer chatboblene i overblikk-visningen i temabyggeren.
- bebf6a6: Gjør mørk modus valgfritt i temabyggeren.
- 69f5480: Bytter temabyggerens palettgenerator til nøytral fargemetadata, slik at nye paletter får færre kontrastfeil etter valg av basefarge.
- 3f882df: Legger til favicon for Jøkul-portalen
- ca59e65: Legger til komponent for å vise kontraster mellom fargeroller i temabyggeren
- Updated dependencies [99005fd]
- Updated dependencies [ec2360f]
- Updated dependencies [982e7df]
- Updated dependencies [3837eb4]
- Updated dependencies [afcf950]
- Updated dependencies [de58f5c]
- Updated dependencies [466c260]
- Updated dependencies [c8d223b]
- Updated dependencies [d26e11e]
- Updated dependencies [9aee36f]
- Updated dependencies [2620af5]
  - @fremtind/jokul@5.1.0

## 1.7.5

### Patch Changes

- 78919bb: Flytter temabyggeren inn i Next-strukturen og setter opp steg, tokenredigering og preview.
- a754c89: Kobler kontrastfargefeltet i temabyggeren til generering av fargeskala.
- 2cc4ac7: Legger til `Accordion` rundt `ExpandablePanel`s der vi bruker dem i portalen, så de ikke får feil utseende.
- 739153e: Legger til fontvalg i temabyggeren og bruker valgt font i forhåndsvisningen.
- d94cfc1: Legger til funksjonalitet for generering av farger i temabyggeren
- Updated dependencies [a893c6c]
- Updated dependencies [fcee378]
- Updated dependencies [e872aa2]
- Updated dependencies [d83d84e]
- Updated dependencies [9ff0f50]
- Updated dependencies [76ba2fd]
  - @fremtind/jokul@5.0.5

## 1.7.4

### Patch Changes

- 3a1fed3: Flytter fargeredigeringen i temabyggeren ut av modal.
- Updated dependencies [2acd4d4]
- Updated dependencies [433192a]
- Updated dependencies [469268f]
  - @fremtind/jokul@5.0.4

## 1.7.3

### Patch Changes

- Updated dependencies [389f5eb]
  - @fremtind/jokul@5.0.3

## 1.7.2

### Patch Changes

- Updated dependencies [4ad21c5]
- Updated dependencies [214baac]
- Updated dependencies [0e10fd3]
- Updated dependencies [f7d7ed5]
  - @fremtind/jokul@5.0.2

## 1.7.1

### Patch Changes

- 1c4ecfe: Fjerner unødvendig bruk av `cursor: pointer` i komponenter
- Updated dependencies [8bbd3b3]
- Updated dependencies [1c4ecfe]
- Updated dependencies [b476334]
- Updated dependencies [6eea5ba]
- Updated dependencies [02e434c]
- Updated dependencies [2e318ec]
- Updated dependencies [855181b]
- Updated dependencies [421f967]
- Updated dependencies [81f3f21]
- Updated dependencies [b0a5de5]
  - @fremtind/jokul@5.0.1

## 1.7.0

### Minor Changes

- cb902b8: Fremtind Grotesk er historie og byttet ut med Inter.

### Patch Changes

- d059822: Utvider portalsøket til å søke i flere relevante Sanity-felt for komponenter, blant annet slug, dokumentasjonstekst og ting å tenke på.
- 9554b03: La til en ny `/theme-builder`-flate i portalen for å utforske og redigere fargetokens.

  Løsningen bygger på `color.tokens.json`, bruker Jøkul-komponenter i editor og forhåndsvisning, og støtter både visuell redigering og redigering i rå JSON.

- 90597a3: Legger til fallback for Storybook-eksempler som ikke kan vises i portalen.
- cb11a88: Sikkerhetsoppdateringer
- 43f24fa: Fjerner fluid typografi for tittelen på komponentsiden som peker på fontstørrelser vi ikke har lenger. Det er også eneste sted i løsningen vi brukte fluid typografi.
- Updated dependencies [c25012b]
- Updated dependencies [0f2d59c]
- Updated dependencies [1c9ed52]
- Updated dependencies [139f367]
- Updated dependencies [0618c96]
- Updated dependencies [562fdc0]
- Updated dependencies [b26782d]
- Updated dependencies [64c9e3a]
- Updated dependencies [a3724e9]
- Updated dependencies [4af3668]
- Updated dependencies [4f92a1c]
- Updated dependencies [972f5e1]
- Updated dependencies [bfa1179]
- Updated dependencies [73b1b84]
- Updated dependencies [e87c25a]
- Updated dependencies [841287d]
- Updated dependencies [2bcd1ff]
- Updated dependencies [67f321f]
- Updated dependencies [023fa4b]
- Updated dependencies [0afce01]
- Updated dependencies [e1f5100]
- Updated dependencies [f6c71ab]
- Updated dependencies [cb902b8]
- Updated dependencies [e16b362]
- Updated dependencies [cb11a88]
  - @fremtind/jokul@5.0.0

## 1.6.0

### Minor Changes

- 2068f12: Legger til sporing med Mixpanel

  - Sporer sidevisninger automatisk
  - Legger til generisk `track`-funksjon som kan brukes i portalen
  - Skrur av persistence i Mixpanel, slik at det ikke blir brukt cookies i
    forbindelse med sporingen.
  - Sender trafikk til Mixpanel via vår egen server

## 1.5.8

### Patch Changes

- ae01ca8: Sørger for at GitHub-lenkene nederst på komponentsidene åpnes i ny fane.
- Updated dependencies [3adb63f]
- Updated dependencies [6da4cf0]
- Updated dependencies [78c3295]
  - @fremtind/jokul@4.7.2

## 1.5.7

### Patch Changes

- 2ebee23: Fjerner fluid typografi for tittelen på komponentsiden. `clamp()`-funksjonen mangler en verdi for å fungere som den skal, og det er også eneste sted i løsningen vi brukte fluid typografi.
- Updated dependencies [4fa11d8]
- Updated dependencies [a605ac6]
- Updated dependencies [306ae87]
- Updated dependencies [163654c]
  - @fremtind/jokul@4.7.1

## 1.5.6

### Patch Changes

- Updated dependencies [183e662]
- Updated dependencies [2f60736]
  - @fremtind/jokul@4.7.0

## 1.5.5

### Patch Changes

- Updated dependencies [36ed80d]
- Updated dependencies [8e7bd89]
- Updated dependencies [9a465ec]
  - @fremtind/jokul@4.6.1

## 1.5.4

### Patch Changes

- ff2a93e: Rydder opp i oversiktsvisningene i portalen ved å bruke felles `Overview`-komponenter for komponenter, fundamenter og relaterte komponenter.

  Forbedrer håndteringen av thumbnails og placeholder-bilder, og fikser Docker-oppsettet slik at statiske filer i `portal/public` blir med i portal-builden.

- Updated dependencies [c52b4eb]
- Updated dependencies [c86e3dc]
- Updated dependencies [372066b]
  - @fremtind/jokul@4.6.0

## 1.5.3

### Patch Changes

- Updated dependencies [6ff5d0e]
  - @fremtind/jokul@4.5.1

## 1.5.2

### Patch Changes

- Updated dependencies [345112f]
- Updated dependencies [df80c9a]
- Updated dependencies [9e902bc]
- Updated dependencies [1e346cf]
- Updated dependencies [a7411d3]
- Updated dependencies [8b82af2]
- Updated dependencies [19868f5]
- Updated dependencies [0acc2b9]
  - @fremtind/jokul@4.5.0

## 1.5.1

### Patch Changes

- Updated dependencies [c9de3ac]
- Updated dependencies [efca3ab]
  - @fremtind/jokul@4.4.0

## 1.5.0

### Minor Changes

- faab13c: Implementert søk etter innhold

### Patch Changes

- Updated dependencies [dc0b558]
- Updated dependencies [5984395]
- Updated dependencies [405ba5e]
- Updated dependencies [21f66a1]
  - @fremtind/jokul@4.3.0

## 1.4.35

### Patch Changes

- Updated dependencies [0fe94d0]
  - @fremtind/jokul@4.2.0

## 1.4.34

### Patch Changes

- Updated dependencies [da47aa4]
  - @fremtind/jokul@4.1.5

## 1.4.33

### Patch Changes

- Updated dependencies [5828a7b]
  - @fremtind/jokul@4.1.4

## 1.4.32

### Patch Changes

- Updated dependencies [ac97d9d]
  - @fremtind/jokul@4.1.3

## 1.4.31

### Patch Changes

- Updated dependencies [14e40b2]
  - @fremtind/jokul@4.1.2

## 1.4.30

### Patch Changes

- Updated dependencies [1c185b7]
- Updated dependencies [ea6e856]
- Updated dependencies [558144f]
- Updated dependencies [6a89361]
- Updated dependencies [02e504b]
  - @fremtind/jokul@4.1.1

## 1.4.29

### Patch Changes

- Updated dependencies [5a6e480]
- Updated dependencies [ee6e635]
- Updated dependencies [0665828]
- Updated dependencies [3618a43]
- Updated dependencies [a4fef79]
- Updated dependencies [ae7b61a]
  - @fremtind/jokul@4.1.0

## 1.4.28

### Patch Changes

- cc2c719: Legg til tilbake lenke for undersider
- Updated dependencies [59effb8]
- Updated dependencies [8a53beb]
- Updated dependencies [eecb6e9]
- Updated dependencies [c0a2bd5]
  - @fremtind/jokul@4.0.3

## 1.4.27

### Patch Changes

- 132e1b0: Innfører `--portal-header-height` til å justere sticky table-headere slik at det ikke
  overlapper portal headeren.
- 2e47aec: Fikser en feil der bildene i komponentkortene i portalen ble kuttet av nederst.
- Updated dependencies [e3a982b]
- Updated dependencies [18b0848]
  - @fremtind/jokul@4.0.2

## 1.4.26

### Patch Changes

- Updated dependencies [962a1b2]
- Updated dependencies [042209a]
- Updated dependencies [2f08bbf]
- Updated dependencies [80d35cd]
  - @fremtind/jokul@4.0.1

## 1.4.25

### Patch Changes

- Updated dependencies [d094b4e]
  - @fremtind/jokul@4.0.0

## 1.4.24

### Patch Changes

- 5841745: justerbar høyde for Storybook-iframe i portalen

## 1.4.23

### Patch Changes

- Updated dependencies [9ee6989]
- Updated dependencies [e001cef]
  - @fremtind/jokul@3.7.0

## 1.4.22

### Patch Changes

- a81007c: Oppdaterer Next.js og tilhørende pakker for å få med tetting av sikkerhetshull.

## 1.4.21

### Patch Changes

- Updated dependencies [0177006]
  - @fremtind/jokul@3.6.1

## 1.4.20

### Patch Changes

- Updated dependencies [7fe2a5f]
- Updated dependencies [7f19854]
  - @fremtind/jokul@3.6.0

## 1.4.19

### Patch Changes

- ab0480c: Oppdater Next.js til nyeste versjon for å tette et kritisk sikkerhetshull i React Server Components.

## 1.4.18

### Patch Changes

- Updated dependencies [28d545e]
  - @fremtind/jokul@3.5.3

## 1.4.17

### Patch Changes

- Updated dependencies [1cc090e]
  - @fremtind/jokul@3.5.2

## 1.4.16

### Patch Changes

- Updated dependencies [6766086]
  - @fremtind/jokul@3.5.1

## 1.4.15

### Patch Changes

- Updated dependencies [f055f7e]
- Updated dependencies [97c4200]
- Updated dependencies [29ff5ae]
  - @fremtind/jokul@3.5.0

## 1.4.14

### Patch Changes

- Updated dependencies [a3a203d]
- Updated dependencies [b447808]
- Updated dependencies [0eda9e8]
- Updated dependencies [75839aa]
- Updated dependencies [6dc3dd2]
- Updated dependencies [f33b677]
  - @fremtind/jokul@3.4.0

## 1.4.13

### Patch Changes

- Updated dependencies [9af9cc3]
  - @fremtind/jokul@3.3.1

## 1.4.12

### Patch Changes

- b40db27: Legg til en `Search`-komponent. Før har man måttet bruke en kombinasjon av props på `TextInput` for å få den til å se ut som et søkefelt. Med denne komponenten slipper du det, og den blir semantisk riktigere.

  I tillegg følger det med:

  - en `Search.Button`, som er en egen knapp tiltenkt kun søkefeltet.
  - en knapp som enkelt tømmer søkefeltet.

  Du kan bruke komponenten enten med eller uten et `form`-element, avhengig av behov. Husk at dersom du wrapper søkefeltet i et skjema kan du også sette `type="submit"` på `Search.Button` for å håndtere søking (uten et tredjepartsbibliotek).

  **OBS**: `Search` bruker `InputGroup`, og støtter derfor alle props som også finnes i den. Vær oppmerksom på at `label` er skjult by default. Dette kan du endre med `labelProps`-propen.

- 2e90247: Rettet byggefeilen i jokul-portal-deploy forårsaket av en avhengighetskonflikt ved å oppgradere @sanity/client pakken.
- Updated dependencies [b68ade2]
- Updated dependencies [b40db27]
- Updated dependencies [cce0ef3]
- Updated dependencies [a45a566]
- Updated dependencies [57c1d4f]
- Updated dependencies [9f18961]
  - @fremtind/jokul@3.3.0

## 1.4.11

### Patch Changes

- Updated dependencies [474d28f]
- Updated dependencies [28ba168]
- Updated dependencies [0858502]
- Updated dependencies [1391356]
  - @fremtind/jokul@3.2.0

## 1.4.10

### Patch Changes

- 4134008: Sortering av komponenter baserer seg nå på kategorier istedenfor stikkord

## 1.4.9

### Patch Changes

- Updated dependencies [d2d539e]
- Updated dependencies [8713b86]
  - @fremtind/jokul@3.1.0

## 1.4.8

### Patch Changes

- def9c2f: Oppdaterer `Flex`-komponenten med ny funksjonalitet for responsivitet og layout.

  - De fleste flex-egenskaper er eksponert via props
  - Mulighet for å styre hvordan komponenten vises ved hjelp av props
  - Støtte for forskjellige verdier på forskjellige breakpoints
  - Mulighet for å styre layout med kolonner
  - Stilene til flex blir ikke lenger satt inline slik at de kan overstyres

  **BREAKING**
  Avstander i `Flex` baserer seg nå på våre nye, semantiske spacing-tokens. Man må derfor oppdatere vardiene for `gap` og lignende props.

  ```diff
  - <Flex gap={16}>
  + <Flex gap="s">
  ```

  For mer informasjon om bruk av komponenten, og det nye APIet, se portalen og eksemplene i Storybook.

- Updated dependencies [bc3e9f1]
- Updated dependencies [def9c2f]
- Updated dependencies [676f44e]
- Updated dependencies [23152ee]
  - @fremtind/jokul@3.0.0

## 1.4.7

### Patch Changes

- Updated dependencies [fcfa2c6]
  - @fremtind/jokul@2.0.0

## 1.4.6

### Patch Changes

- Updated dependencies [98bdec6]
- Updated dependencies [4598e1e]
  - @fremtind/jokul@1.6.0

## 1.4.5

### Patch Changes

- 2b9ffaa: - Rettet opp i importen av CSS-stiler for komponenter i [global.scss](<https://github.com/fremtind/jokul/blob/main/portal/src/app/(frontend)/global.scss#L5>).
  - Endret bakgrunnsfargen til body i portalen fra `--jkl-color-background-container-high` til `--jkl-color-background-page`.
- Updated dependencies [74e9d27]
- Updated dependencies [1a60d17]
- Updated dependencies [68b580f]
- Updated dependencies [9eba724]
  - @fremtind/jokul@1.5.1

## 1.4.4

### Patch Changes

- Updated dependencies [6c47b7a]
- Updated dependencies [d306833]
- Updated dependencies [ed30758]
- Updated dependencies [3b2293c]
- Updated dependencies [de25ed3]
- Updated dependencies [656db36]
- Updated dependencies [6852e3e]
- Updated dependencies [8705b2f]
- Updated dependencies [9f552db]
- Updated dependencies [f084272]
  - @fremtind/jokul@1.5.0

## 1.4.3

### Patch Changes

- 297b581: Bytter til å bruke `ComponentGrid` for å vise relaterte komponenter på komponentsiden, slik at visningsinnstillingene blir tatt hensyn til der også.
- Updated dependencies [2c289e8]
  - @fremtind/jokul@1.4.1

## 1.4.2

### Patch Changes

- Updated dependencies [48100dd]
  - @fremtind/jokul@1.4.0

## 1.4.1

### Patch Changes

- 5f1b652: Det viser seg at `useReactiveGetCookies` ikke var så smart som jeg trodde, så for å unngå et flash av standardinnstillinger når siden lastes inn henter vi nå brukerinnstillingene på server og sender inn til komponentene _i tillegg til_ å hente dem "live" under bruk av siden.

## 1.4.0

### Minor Changes

- 4390859: Refaktorerer komponentoversikten og tilhørende innstillinger.

  - Bruker context og funksjoner fra `cookies-next` for lagring av innstillinger
  - Flytter filtrering av komponenter til rot av komponentoversiktssiden for å få mer rendret på server
  - Flytter noen komponenter ut av sidestrukturen så de lettere kan brukes andre steder (`ComponentCard`, `ComponentGrid` og `PreferencesMenu`)

### Patch Changes

- Updated dependencies [eb9e319]
  - @fremtind/jokul@1.3.0

## 1.3.6

### Patch Changes

- Updated dependencies [5e23ffd]
  - @fremtind/jokul@1.2.4

## 1.3.5

### Patch Changes

- Updated dependencies [d3770c2]
  - @fremtind/jokul@1.2.3

## 1.3.4

### Patch Changes

- Updated dependencies [c4363f0]
  - @fremtind/jokul@1.2.2

## 1.3.3

### Patch Changes

- Updated dependencies [a726eca]
- Updated dependencies [fd147a1]
  - @fremtind/jokul@1.2.1

## 1.3.2

### Patch Changes

- Updated dependencies [f09834d]
- Updated dependencies [5d3dd20]
  - @fremtind/jokul@1.2.0

## 1.3.1

### Patch Changes

- Updated dependencies [5be6060]
- Updated dependencies [9a4f03d]
  - @fremtind/jokul@1.1.2

## 1.3.0

### Minor Changes

- 9a097de: Legger til serverside-logging i Jøkul-portalen for enklere overvåking av driften.
  Vi logger alle sidevisninger, pluss status for Express-serveren.

## 1.2.1

### Patch Changes

- Updated dependencies [7bcab64]
  - @fremtind/jokul@1.1.1

## 1.2.0

### Minor Changes

- d95bea7: Lagt til webhook-basert cache invalidation for umiddelbare bloggoppdateringer i produksjon

  Løser cache-problemer hvor nye Sanity-innlegg ikke viste seg umiddelbart på deployed miljøer ved å implementere automatisk cache revalidation via webhook-integrasjon.

### Patch Changes

- Updated dependencies [06804df]
- Updated dependencies [f62ee78]
- Updated dependencies [a7caf53]
- Updated dependencies [1563f3c]
  - @fremtind/jokul@1.1.0

## 1.1.5

### Patch Changes

- 3406c20: Import av komponenter fra roten av `@fremtind/jokul` er ikke lenger mulig.

  For å fikse dette må alle importer oppdateres til å peke direkte på den spesifikke modulen:

  **FØR:**

  ```typescript
  import { Card } from "@fremtind/jokul";
  ```

  **ETTER:**

  ```typescript
  import { Card } from "@fremtind/jokul/card";
  ```

  `ScreenReaderOnly`-komponenten er også flyttet og må nå importeres fra `@fremtind/jokul/screen-reader-only`.

- b5c52a6: Retter opp i et SSR-problem som forårsaker hydration mismatch og en visuell flimring i komponentgalleri-siden. Problemet stammer fra en konflikt mellom server- og klient-rendret HTML, ettersom serveren ikke har tilgang til `localStorage`.

  Endringene som er gjort løser konflikten ved å bytte fra `localStorage` til `cookies`:

  1.  **Bytter fra localStorage til cookies:**
      Bruker `cookies-next` biblioteket for å håndtere cookies på klient-siden, som eliminerer problemet med at serveren ikke har tilgang til `localStorage`.
  2.  **Server-side cookie-lesing:**
      Hovedsiden (`page.tsx`) leser cookies med Next.js `cookies()` funksjon og sender verdien som `mode` prop til `ComponentGallery`.
  3.  **klient-side cookie-håndtering:**
      `ComponentGallery` bruker `getCookie` og `setCookie` fra `cookies-next` for å lese og skrive brukerens valgte visningstype.

- Updated dependencies [3406c20]
- Updated dependencies [e37cecd]
- Updated dependencies [4ac8c73]
- Updated dependencies [01e2b18]
- Updated dependencies [c3bad0f]
- Updated dependencies [e4967c9]
- Updated dependencies [0fc189c]
- Updated dependencies [a726267]
- Updated dependencies [e6a6d55]
- Updated dependencies [2610a20]
- Updated dependencies [73f2e61]
  - @fremtind/jokul@1.0.0

## 1.1.4

### Patch Changes

- Updated dependencies [fb54ec3]
  - @fremtind/jokul@0.71.2

## 1.1.3

### Patch Changes

- 6f5d3da: Artiklene i portalen (under punktet "Artikler") vises nå uten omriss, og med litt bedre kontroll over størrelse og avstand mellom hver artikkel i listen.

## 1.1.2

### Patch Changes

- Updated dependencies [79c94c3]
  - @fremtind/jokul@0.71.1

## 1.1.1

### Patch Changes

- 43ae6d8: Oppgradert/slettet avhengigheter i monorepo
- Updated dependencies [8a9434b]
- Updated dependencies [43ae6d8]
- Updated dependencies [04d9540]
  - @fremtind/jokul@0.71.0

## 1.1.0

### Minor Changes

- 9c6aeb9: Vi har implementert Live Preview for Sanity i Jøkul-portalen. Det vil si at du kan forhåndsvise endringene dine mens du gjør dem, rett i Studio!

  Velg "Presentation" helt øverst i skjermbildet i Sanity Studio, naviger deg til siden du vil redigere i forhåndsvisningen, og klikk på innholdet du vil endre. I panelet på høyre side vil du komme rett til feltet der innholdet er definert, og kan fortsette å redigere siden mens du ser forhåndsvisningen oppdatere seg til venstre ✨

### Patch Changes

- 0dd1b41: Portal: Bruk serverside-variabler for Sanity datasett slik at vi kan styre det fra miljø i stedet for i bygg
- Updated dependencies [60470d5]
  - @fremtind/jokul@0.70.0

## 1.0.2

### Patch Changes

- Updated dependencies [c89ebef]
  - @fremtind/jokul@0.69.2

## 1.0.1

### Patch Changes

- Updated dependencies [27b0912]
  - @fremtind/jokul@0.69.1
