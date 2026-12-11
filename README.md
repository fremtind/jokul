# Jøkul

[Jøkul](https://jokul.fremtind.no) er et designsystem utviklet av [Fremtind](https://fremtind.no).

Jøkul gir deg ferdige React-komponenter samt CSS- og SCSS-stilark for de grunnleggende komponentene og designmønstrene til Fremtind. De følger Fremtinds designprinsipper.

React-komponentene våre er den raskeste og enkleste måten å ta i bruk Jøkul. Alle komponenter og stilark leveres nå som én konsolidert pakke: `@fremtind/jokul`. CSSen er tilgjengelig som separate stilark, så om du ikke bruker React kan du fremdeles bruke Jøkul.

## Kom i gang

For å starte utviklingsserveren for Jøkul lokalt må du først ha installert:

- [Node](https://nodejs.org/en)-versjonen definert i [`.nvmrc`](./.nvmrc), gjerne via [Node Version Manager (NVM)](https://github.com/nvm-sh/nvm).
- [pnpm](https://pnpm.io/installation#using-corepack), gjerne via `corepack` eller `npm`.
    - På de nye Fremtind-Macene kan det hende at du må installere `corepack` via Homebrew for at det skal fungere ordentlig: Installer med `brew install corepack`, og gjør klar med `corepack install` inne i Jøkul-mappa.

## Oppstart og utvikling

For å komme i gang med Jøkul-prosjektet, klon repoet og installer avhengighetene:

- Kjør `pnpm i` på rot i repoet for å installere avhengighetene.
- Kjør `pnpm dev` for å starte portal + Storybook.
- Kjør `pnpm dev:portal` for kun portalen.
- Kjør `pnpm dev:storybook` for kun Storybook.

### Oppsett av linting og formatering

Vi bruker verktøyet [Biome](https://biomejs.dev/) for både formatering og linting av koden i prosjektet. Linting og formatering skjer automatisk ved commit, men vi anbefaler også at du setter opp IDEen din til å bruke Biome så den ikke krangler med våre innstillinger.

Det finnes plugins for både [VSCode](https://marketplace.visualstudio.com/items?itemName=biomejs.biome) og [IntelliJ](https://plugins.jetbrains.com/plugin/22761-biome), som må installeres for å få funksjonaliteten i editoren. Etter å ha installert plugin-en må du fortelle editoren at den skal bruke Biome for formatering og linting.

#### Oppsett av Biome i VSCode

Etter å ha installert plugin-en, åpne innstillingene og søk på `format`. Velg Biome under valget "Editor: Default Formatter". **NB!** vi anbefaler at du gjør dette under "Workspace", siden de fleste andre prosjekter bruker Prettier for formatering.

<img width="581" alt="Skjermbilde 2025-05-23 kl  10 08 09" src="https://github.com/user-attachments/assets/4f85b67b-5590-43f8-ab33-8549f3c92c40" />

Deretter kan du søke etter `eslint` og fjerne avkrysningen ved "Eslint: Enable", for å unngå at Eslint krangler med Biome. Sørg også for at "Eslint > Format: Enable" er skrudd av. Disse endringene bør også gjøres under "Workspace".

<img width="374" alt="Skjermbilde 2025-05-23 kl  10 10 41" src="https://github.com/user-attachments/assets/ec33a8a7-f305-450b-b15f-33756de53527" />

### Tips under utvikling

- Ikke bruk `pnpm reboot` som et generelt feilsøkingstiltak. Den kjører `pnpm clean` (`git clean -xfd -e '*.env*'`), som kan slette ikke-versjonerte og ignorerte filer (med unntak for `*.env*`) før avhengighetene installeres og prosjektet bygges på nytt. Hvis du bevisst vil gjøre dette, sjekk først hva som vil bli slettet med `git clean -ndx -e '*.env*'` fra repo-roten.

## Releases

Repoet bruker Changesets på standard måte med `.changeset/config.json`, changeset-filer i `.changeset/` og `changesets/action` i GitHub Actions.

`main` er hovedbranchen for utvikling og publiserer normalt beta-versjoner med npm-taggen `next`. I tillegg finnes vedlikeholdte grener på formen `jokul-N.x` (f.eks. `jokul-5.x`) for eldre major-versjoner. Hvilke grener som vedlikeholdes, hvilket bump-nivå de kan motta, og hvilken av dem som er `latest`, er definert i [`.github/maintained-versions.json`](.github/maintained-versions.json).

Publisering skjer i én felles GitHub Actions-workflow (`release.yml`) som trigges ved push til `main` eller en `jokul-*`-branch. Workflowen finner riktig npm dist-tag automatisk:

- På en `jokul-N.x`-branch: `latest` hvis branchen er markert med `"latest": true` i `maintained-versions.json`, ellers `version-N`.
- På `main`: tag-en definert i `.changeset/pre.json` hvis den finnes (dvs. når `main` er i prerelease-modus), ellers `latest`.

Denne logikken er samlet i [`scripts/find-release-tag.mjs`](scripts/find-release-tag.mjs), som også brukes av workflowen for Storybook branch-preview.

### Backport til vedlikeholdte grener

Endringer utvikles på `main` og backportes automatisk til de vedlikeholdte `jokul-N.x`-grenene ved hjelp av workflowen `backport.yml`:

1. Når en PR mot `main` merges, leser workflowen changeset-filene som ble lagt til i PR-en og finner høyeste bump-nivå (patch/minor/major) blant dem.
2. [`scripts/find-backport-targets.mjs`](scripts/find-backport-targets.mjs) filtrerer grenene i `maintained-versions.json` til dem som har konfigurert et `maxBump` som er høyt nok til å motta denne endringen.
3. For hver aktuell gren opprettes en egen branch, PR-ens commits cherry-pickes over, og en PR åpnes automatisk mot grenen.
4. Hvis cherry-picken gir konflikt, opprettes PR-en likevel med instruksjoner for manuell konfliktløsning.

Backport kan også trigges manuelt for en gitt PR via `workflow_dispatch`.

### Relevante scripts

- `pnpm changeset` oppretter et changeset.
- `pnpm release:version` kjører versjonering med Changesets.
- `pnpm release:pre:enter` går inn i prerelease-modus.
- `pnpm release:pre:exit` går ut av prerelease-modus.
- `pnpm release:publish` bygger og publiserer pakkene i repoet.

### Release av ny major

Når vi skal utgi ny major-versjon av Jøkul følger vi følgende oppskrift

1. Lag en ny branch ut fra `main`. I denne branchen
    - Gå ut av prerelease-modus med `pnpm release:pre:exit`
    - Oppdater versjoner av pakkene med `pnpm release:version`
    - Lag en PR med disse endringene mot `main`
2. Merge inn PRen du nettopp laget. **Ny major-versjon vil nå bli publisert**
3. Lag en ny branch for versjonen du nettopp publiserte, f.eks. `jokul-7.x` hvis du publiserte versjon `7.0.0`, og oppdater `.github/maintained-versions.json`. Dette gjør du med scriptet [`scripts/create-backport-branch.mjs`](scripts/create-backport-branch.mjs), kjørt fra en ren branch ut fra `main`:

    ```sh
    pnpm release:backport-branch
    ```

    Uten argumenter spørres du om major, `latest`, maks bump-nivå og om branchen skal pushes. Alt kan også gis som argumenter, f.eks. `--major 7 --max-bump minor --latest --push`. `--yes` hopper over spørsmålene.

    Scriptet lager `jokul-7.x` ut fra `origin/main`, markerer `@fremtind/stylelint-config-jkl` som privat på den nye branchen (pakken publiseres kun fra `main`, ellers feiler release når en backportet changeset bumper den), legger branchen til i `maintained-versions.json` og pusher den. Uten `--push` blir branchen bare laget lokalt.

    Majoren må stemme med versjonen på `--ref` (`origin/main` som standard), så du får en feilmelding hvis du prøver å lage `jokul-7.x` fra en `main` som ikke er på 7. Kjører du scriptet i dette steget er `main` ute av prerelease-modus og står på den nye majoren. Lager du branchen i etterkant, pek `--ref` på en tag eller sha, f.eks. `--ref @fremtind/jokul@7.0.0`.

    `--max-bump` styrer hvor høyt changeset-nivå som backportes til branchen, og er `minor` med `--latest` og ellers `patch`. Den nyeste branchen publiserer alltid med npm-taggen `latest`, så `--latest` er på som standard når majoren er høyere enn de som står i registeret — da flyttes `"latest": true` fra forrige branch, slik at kun én branch publiserer `latest`.
4. Lag en PR med endringen i `.github/maintained-versions.json` mot `main`, og **merg den før den første releasen fra den nye branchen**. Registeret leses alltid fra `main`, så endringen trenger ikke backportes — men før den er merget vil `jokul-7.x` publisere med npm-taggen `version-7` selv om den skal være `latest`. Grenbeskyttelse og merge-kø settes opp av GitHub-rulesets som matcher `jokul-[0-9].x`, så det trengs ikke gjøres per branch
5. Skru på igjen prerelease-modus i `main` med `pnpm release:pre:enter`

## Bruk av pakkene

Vi har en egen guide som hjelper deg med å [komme i gang](https://github.com/fremtind/jokul/tree/main/packages/jokul#fremtindjokul) som ny bruker av Jøkul.

## Dokumentasjon

I [dokumentasjonen](https://jokul.fremtind.no/) finner du:

- Informasjon om hvordan du bruker Jøkul.
- Designprinsippene til Fremtind.
- Detaljert dokumentasjon for hver komponent, inkludert eksempler.
- Guider for ulike ting, blant annet [hvordan gjøre endringer i Jøkul](https://jokul.fremtind.no/guider/hvordan-endre-jokul).
- [Bloggen vår](https://jokul.fremtind.no/blog/), med jevnlige oppsummeringer av hva som er nytt i Jøkul.

## Code of Conduct

Jøkul er et åpent og positivt felleskap der alle skal føle seg velkommen. Gjør deg kjent med [våre etiske regler for bidragsytere](./CODE_OF_CONDUCT.md) før du deltar med bidrag.

## Lisens

Jøkul er distribuert under [MIT-lisensen](./LICENSE) for åpen kildekode.

## Bidragsytere

Takk for bidrag fra disse flotte menneskene ([emoji-oversikt](https://allcontributors.org/docs/en/emoji-key)):

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/piofinn"><img src="https://avatars1.githubusercontent.com/u/25739615?v=4?s=100" width="100px;" alt="Pio Rasch-Halvorsen"/><br /><sub><b>Pio Rasch-Halvorsen</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=piofinn" title="Code">💻</a> <a href="https://github.com/fremtind/jokul/pulls?q=is%3Apr+reviewed-by%3Apiofinn" title="Reviewed Pull Requests">👀</a> <a href="https://github.com/fremtind/jokul/commits?author=piofinn" title="Documentation">📖</a> <a href="https://github.com/fremtind/jokul/issues?q=author%3Apiofinn" title="Bug reports">🐛</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/gbrownlee"><img src="https://avatars1.githubusercontent.com/u/888229?v=4?s=100" width="100px;" alt="Glenn A. Brownlee"/><br /><sub><b>Glenn A. Brownlee</b></sub></a><br /><a href="#projectManagement-gbrownlee" title="Project Management">📆</a> <a href="#eventOrganizing-gbrownlee" title="Event Organizing">📋</a> <a href="https://github.com/fremtind/jokul/issues?q=author%3Agbrownlee" title="Bug reports">🐛</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/lfbergee"><img src="https://avatars0.githubusercontent.com/u/46530368?v=4?s=100" width="100px;" alt="Leiv Fredrik Berge"/><br /><sub><b>Leiv Fredrik Berge</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=lfbergee" title="Code">💻</a> <a href="https://github.com/fremtind/jokul/commits?author=lfbergee" title="Documentation">📖</a> <a href="#infra-lfbergee" title="Infrastructure (Hosting, Build-Tools, etc)">🚇</a> <a href="https://github.com/fremtind/jokul/pulls?q=is%3Apr+reviewed-by%3Alfbergee" title="Reviewed Pull Requests">👀</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Saegrov"><img src="https://avatars2.githubusercontent.com/u/124469?v=4?s=100" width="100px;" alt="Simen Sægrov"/><br /><sub><b>Simen Sægrov</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=Saegrov" title="Code">💻</a> <a href="https://github.com/fremtind/jokul/pulls?q=is%3Apr+reviewed-by%3ASaegrov" title="Reviewed Pull Requests">👀</a> <a href="https://github.com/fremtind/jokul/issues?q=author%3ASaegrov" title="Bug reports">🐛</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Steinop"><img src="https://avatars3.githubusercontent.com/u/51952891?v=4?s=100" width="100px;" alt="Steinop"/><br /><sub><b>Steinop</b></sub></a><br /><a href="#design-Steinop" title="Design">🎨</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/ambientconflict"><img src="https://avatars2.githubusercontent.com/u/32671873?v=4?s=100" width="100px;" alt="ambientconflict"/><br /><sub><b>ambientconflict</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=ambientconflict" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/nicolhag"><img src="https://avatars3.githubusercontent.com/u/7604910?v=4?s=100" width="100px;" alt="Nicolai Hagen"/><br /><sub><b>Nicolai Hagen</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=nicolhag" title="Code">💻</a></td>
    </tr>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/stianlik"><img src="https://avatars0.githubusercontent.com/u/410251?v=4?s=100" width="100px;" alt="Stian Liknes"/><br /><sub><b>Stian Liknes</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=stianlik" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/hhannestad"><img src="https://avatars3.githubusercontent.com/u/51953832?v=4?s=100" width="100px;" alt="hhannestad"/><br /><sub><b>hhannestad</b></sub></a><br /><a href="#design-hhannestad" title="Design">🎨</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/idalower"><img src="https://avatars2.githubusercontent.com/u/47539074?v=4?s=100" width="100px;" alt="idalower"/><br /><sub><b>idalower</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=idalower" title="Documentation">📖</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Gorild"><img src="https://avatars3.githubusercontent.com/u/51953080?v=4?s=100" width="100px;" alt="Gorild"/><br /><sub><b>Gorild</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=Gorild" title="Documentation">📖</a> <a href="https://github.com/fremtind/jokul/pulls?q=is%3Apr+reviewed-by%3AGorild" title="Reviewed Pull Requests">👀</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Mikkelinski"><img src="https://avatars1.githubusercontent.com/u/8458054?v=4?s=100" width="100px;" alt="Mikkel Blytt"/><br /><sub><b>Mikkel Blytt</b></sub></a><br /><a href="#design-Mikkelinski" title="Design">🎨</a> <a href="https://github.com/fremtind/jokul/commits?author=Mikkelinski" title="Documentation">📖</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Martinvks"><img src="https://avatars1.githubusercontent.com/u/5469666?v=4?s=100" width="100px;" alt="Martinvks"/><br /><sub><b>Martinvks</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=Martinvks" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/42tte"><img src="https://avatars0.githubusercontent.com/u/8436510?v=4?s=100" width="100px;" alt="Kristoffer Nordström"/><br /><sub><b>Kristoffer Nordström</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=42tte" title="Code">💻</a></td>
    </tr>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/frisol97"><img src="https://avatars3.githubusercontent.com/u/51901763?v=4?s=100" width="100px;" alt="Frida Thorkildsen Solhaug"/><br /><sub><b>Frida Thorkildsen Solhaug</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=frisol97" title="Code">💻</a> <a href="https://github.com/fremtind/jokul/pulls?q=is%3Apr+reviewed-by%3Afrisol97" title="Reviewed Pull Requests">👀</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/vegardsoerlie"><img src="https://avatars2.githubusercontent.com/u/14551408?v=4?s=100" width="100px;" alt="Vegard Sørlie"/><br /><sub><b>Vegard Sørlie</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=vegardsoerlie" title="Code">💻</a> <a href="https://github.com/fremtind/jokul/issues?q=author%3Avegardsoerlie" title="Bug reports">🐛</a></td>
      <td align="center" valign="top" width="14.28%"><a href="http://eniro.com"><img src="https://avatars3.githubusercontent.com/u/1997921?v=4?s=100" width="100px;" alt="Bjørn Ole Bakke"/><br /><sub><b>Bjørn Ole Bakke</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=BjornBakke" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/almli"><img src="https://avatars2.githubusercontent.com/u/818715?v=4?s=100" width="100px;" alt="almli"/><br /><sub><b>almli</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=almli" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://thomasrognes.github.io/"><img src="https://avatars1.githubusercontent.com/u/33520517?v=4?s=100" width="100px;" alt="Thomas Rognes"/><br /><sub><b>Thomas Rognes</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=thomasrognes" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/sigvehag"><img src="https://avatars0.githubusercontent.com/u/37373812?v=4?s=100" width="100px;" alt="Sigve Hagesæter"/><br /><sub><b>Sigve Hagesæter</b></sub></a><br /><a href="https://github.com/fremtind/jokul/issues?q=author%3Asigvehag" title="Bug reports">🐛</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/EspenSmith"><img src="https://avatars1.githubusercontent.com/u/58692206?v=4?s=100" width="100px;" alt="EspenSmith"/><br /><sub><b>EspenSmith</b></sub></a><br /><a href="#ideas-EspenSmith" title="Ideas, Planning, & Feedback">🤔</a></td>
    </tr>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Murstam"><img src="https://avatars1.githubusercontent.com/u/47025023?v=4?s=100" width="100px;" alt="Murstam"/><br /><sub><b>Murstam</b></sub></a><br /><a href="#design-Murstam" title="Design">🎨</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/fremtind-bot"><img src="https://avatars1.githubusercontent.com/u/57256715?v=4?s=100" width="100px;" alt="fremtind-bot"/><br /><sub><b>fremtind-bot</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=fremtind-bot" title="Documentation">📖</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/joms"><img src="https://avatars2.githubusercontent.com/u/537060?v=4?s=100" width="100px;" alt="Jo Emil Holen"/><br /><sub><b>Jo Emil Holen</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=joms" title="Code">💻</a> <a href="https://github.com/fremtind/jokul/commits?author=joms" title="Documentation">📖</a> <a href="https://github.com/fremtind/jokul/issues?q=author%3Ajoms" title="Bug reports">🐛</a> <a href="#blog-joms" title="Blogposts">📝</a> <a href="https://github.com/fremtind/jokul/pulls?q=is%3Apr+reviewed-by%3Ajoms" title="Reviewed Pull Requests">👀</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://www.linkedin.com/in/eduardoir"><img src="https://avatars1.githubusercontent.com/u/56429532?v=4?s=100" width="100px;" alt="eduardodir"/><br /><sub><b>eduardodir</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=eduardodir" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://storksnestblog.wordpress.com"><img src="https://avatars2.githubusercontent.com/u/50489699?v=4?s=100" width="100px;" alt="Sercan Leylek"/><br /><sub><b>Sercan Leylek</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=SercanSercan" title="Code">💻</a> <a href="#blog-SercanSercan" title="Blogposts">📝</a> <a href="https://github.com/fremtind/jokul/issues?q=author%3ASercanSercan" title="Bug reports">🐛</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/CamillaDahlstroem"><img src="https://avatars2.githubusercontent.com/u/11536996?v=4?s=100" width="100px;" alt="CamillaDahlstroem"/><br /><sub><b>CamillaDahlstroem</b></sub></a><br /><a href="#design-CamillaDahlstroem" title="Design">🎨</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Mikaila94"><img src="https://avatars1.githubusercontent.com/u/10635523?v=4?s=100" width="100px;" alt="Mikail Arslan"/><br /><sub><b>Mikail Arslan</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=Mikaila94" title="Code">💻</a> <a href="#infra-Mikaila94" title="Infrastructure (Hosting, Build-Tools, etc)">🚇</a></td>
    </tr>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Fridaks"><img src="https://avatars1.githubusercontent.com/u/72193934?v=4?s=100" width="100px;" alt="Fridaks"/><br /><sub><b>Fridaks</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=Fridaks" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/larsare"><img src="https://avatars.githubusercontent.com/u/2777720?v=4?s=100" width="100px;" alt="Lars-Are Gudmundsen"/><br /><sub><b>Lars-Are Gudmundsen</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=larsare" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="http://audunberdal.no"><img src="https://avatars.githubusercontent.com/u/57794116?v=4?s=100" width="100px;" alt="Audun Berdal"/><br /><sub><b>Audun Berdal</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=AudunBerdal" title="Code">💻</a> <a href="https://github.com/fremtind/jokul/commits?author=AudunBerdal" title="Documentation">📖</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/fremtind-tony"><img src="https://avatars.githubusercontent.com/u/54317847?v=4?s=100" width="100px;" alt="fremtind-tony"/><br /><sub><b>fremtind-tony</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=fremtind-tony" title="Documentation">📖</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/jarledb"><img src="https://avatars.githubusercontent.com/u/835878?v=4?s=100" width="100px;" alt="Jarle Berentzen"/><br /><sub><b>Jarle Berentzen</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=jarledb" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Stormoen"><img src="https://avatars.githubusercontent.com/u/64519175?v=4?s=100" width="100px;" alt="stormoen"/><br /><sub><b>stormoen</b></sub></a><br /><a href="#design-stormoen" title="Design">🎨</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/kennidenni"><img src="https://avatars.githubusercontent.com/u/31621649?v=4?s=100" width="100px;" alt="Kenneth Apeland"/><br /><sub><b>Kenneth Apeland</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=kennidenni" title="Code">💻</a> <a href="#blog-kennidenni" title="Blogposts">📝</a> <a href="https://github.com/fremtind/jokul/issues?q=author%3Akennidenni" title="Bug reports">🐛</a> <a href="https://github.com/fremtind/jokul/pulls?q=is%3Apr+reviewed-by%3Akennidenni" title="Reviewed Pull Requests">👀</a></td>
    </tr>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/henrikhermansen"><img src="https://avatars.githubusercontent.com/u/435037?v=4?s=100" width="100px;" alt="Henrik Hermansen"/><br /><sub><b>Henrik Hermansen</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=henrikhermansen" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/BjorneOmaFremtind"><img src="https://avatars.githubusercontent.com/u/89779105?v=4?s=100" width="100px;" alt="Bjørne Oma"/><br /><sub><b>Bjørne Oma</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=BjorneOmaFremtind" title="Code">💻</a> <a href="https://github.com/fremtind/jokul/issues?q=author%3ABjorneOmaFremtind" title="Bug reports">🐛</a> <a href="https://github.com/fremtind/jokul/pulls?q=is%3Apr+reviewed-by%3ABjorneOmaFremtind" title="Reviewed Pull Requests">👀</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://wllm.no"><img src="https://avatars.githubusercontent.com/u/1223410?v=4?s=100" width="100px;" alt="William Killerud"/><br /><sub><b>William Killerud</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=wkillerud" title="Documentation">📖</a> <a href="#infra-wkillerud" title="Infrastructure (Hosting, Build-Tools, etc)">🚇</a> <a href="https://github.com/fremtind/jokul/commits?author=wkillerud" title="Code">💻</a> <a href="https://github.com/fremtind/jokul/issues?q=author%3Awkillerud" title="Bug reports">🐛</a> <a href="#blog-wkillerud" title="Blogposts">📝</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/espkva"><img src="https://avatars.githubusercontent.com/u/1224929?v=4?s=100" width="100px;" alt="Espen Kvalvik"/><br /><sub><b>Espen Kvalvik</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=espkva" title="Code">💻</a> <a href="https://github.com/fremtind/jokul/issues?q=author%3Aespkva" title="Bug reports">🐛</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/adriandersen"><img src="https://avatars.githubusercontent.com/u/31202534?v=4?s=100" width="100px;" alt="Adrian Andersen"/><br /><sub><b>Adrian Andersen</b></sub></a><br /><a href="#infra-adriandersen" title="Infrastructure (Hosting, Build-Tools, etc)">🚇</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/kathta"><img src="https://avatars.githubusercontent.com/u/9533278?v=4?s=100" width="100px;" alt="Kathrine "/><br /><sub><b>Kathrine </b></sub></a><br /><a href="#design-kathta" title="Design">🎨</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/tomef96"><img src="https://avatars.githubusercontent.com/u/31108801?v=4?s=100" width="100px;" alt="Tom "/><br /><sub><b>Tom </b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=tomef96" title="Code">💻</a> <a href="https://github.com/fremtind/jokul/issues?q=author%3Atomef96" title="Bug reports">🐛</a></td>
    </tr>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/hjellek"><img src="https://avatars.githubusercontent.com/u/1640160?v=4?s=100" width="100px;" alt="Knut Eirik Leira Hjelle"/><br /><sub><b>Knut Eirik Leira Hjelle</b></sub></a><br /><a href="https://github.com/fremtind/jokul/issues?q=author%3Ahjellek" title="Bug reports">🐛</a> <a href="https://github.com/fremtind/jokul/commits?author=hjellek" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/karimarkhus"><img src="https://avatars.githubusercontent.com/u/91268511?v=4?s=100" width="100px;" alt="karimarkhus"/><br /><sub><b>karimarkhus</b></sub></a><br /><a href="https://github.com/fremtind/jokul/issues?q=author%3Akarimarkhus" title="Bug reports">🐛</a> <a href="#design-karimarkhus" title="Design">🎨</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/HavardPede"><img src="https://avatars.githubusercontent.com/u/30959515?v=4?s=100" width="100px;" alt="Håvard Pedersen"/><br /><sub><b>Håvard Pedersen</b></sub></a><br /><a href="https://github.com/fremtind/jokul/issues?q=author%3AHavardPede" title="Bug reports">🐛</a> <a href="https://github.com/fremtind/jokul/commits?author=HavardPede" title="Code">💻</a> <a href="https://github.com/fremtind/jokul/pulls?q=is%3Apr+reviewed-by%3AHavardPede" title="Reviewed Pull Requests">👀</a></td>
      <td align="center" valign="top" width="14.28%"><a href="http://oyvind.co"><img src="https://avatars.githubusercontent.com/u/4263132?v=4?s=100" width="100px;" alt="Øyvind Nordbø"/><br /><sub><b>Øyvind Nordbø</b></sub></a><br /><a href="#design-onordbo" title="Design">🎨</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/daa1"><img src="https://avatars.githubusercontent.com/u/353737?v=4?s=100" width="100px;" alt="David Aasterud"/><br /><sub><b>David Aasterud</b></sub></a><br /><a href="https://github.com/fremtind/jokul/issues?q=author%3Adaa1" title="Bug reports">🐛</a> <a href="https://github.com/fremtind/jokul/commits?author=daa1" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://matssom.com"><img src="https://avatars.githubusercontent.com/u/26466585?v=4?s=100" width="100px;" alt="Mats Sommervold"/><br /><sub><b>Mats Sommervold</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=matssom" title="Documentation">📖</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Chrihenn"><img src="https://avatars.githubusercontent.com/u/25311543?v=4?s=100" width="100px;" alt="Christopher T. Hennum"/><br /><sub><b>Christopher T. Hennum</b></sub></a><br /><a href="https://github.com/fremtind/jokul/issues?q=author%3AChrihenn" title="Bug reports">🐛</a> <a href="https://github.com/fremtind/jokul/commits?author=Chrihenn" title="Code">💻</a></td>
    </tr>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/mariusingjer"><img src="https://avatars.githubusercontent.com/u/65291983?v=4?s=100" width="100px;" alt="Marius Ingjer"/><br /><sub><b>Marius Ingjer</b></sub></a><br /><a href="https://github.com/fremtind/jokul/issues?q=author%3Amariusingjer" title="Bug reports">🐛</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/paulinfrancis"><img src="https://avatars.githubusercontent.com/u/2670325?v=4?s=100" width="100px;" alt="Francis Paulin"/><br /><sub><b>Francis Paulin</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=paulinfrancis" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/hegebjo"><img src="https://avatars.githubusercontent.com/u/111281400?v=4?s=100" width="100px;" alt="hegebjo"/><br /><sub><b>hegebjo</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=hegebjo" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/matrund"><img src="https://avatars.githubusercontent.com/u/55445268?v=4?s=100" width="100px;" alt="Mathias Rundgreen"/><br /><sub><b>Mathias Rundgreen</b></sub></a><br /><a href="https://github.com/fremtind/jokul/issues?q=author%3Amatrund" title="Bug reports">🐛</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/fremtindelise"><img src="https://avatars.githubusercontent.com/u/117173936?v=4?s=100" width="100px;" alt="Elise Brenna"/><br /><sub><b>Elise Brenna</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=fremtindelise" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/maciejost"><img src="https://avatars.githubusercontent.com/u/30048523?v=4?s=100" width="100px;" alt="maciejost"/><br /><sub><b>maciejost</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=maciejost" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/sigrande"><img src="https://avatars.githubusercontent.com/u/122461187?v=4?s=100" width="100px;" alt="sigrande"/><br /><sub><b>sigrande</b></sub></a><br /><a href="https://github.com/fremtind/jokul/issues?q=author%3Asigrande" title="Bug reports">🐛</a> <a href="https://github.com/fremtind/jokul/commits?author=sigrande" title="Code">💻</a></td>
    </tr>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/markusleitvoll"><img src="https://avatars.githubusercontent.com/u/61907991?v=4?s=100" width="100px;" alt="markusleitvoll"/><br /><sub><b>markusleitvoll</b></sub></a><br /><a href="https://github.com/fremtind/jokul/issues?q=author%3Amarkusleitvoll" title="Bug reports">🐛</a></td>
      <td align="center" valign="top" width="14.28%"><a href="http://glennbarosen.com"><img src="https://avatars.githubusercontent.com/u/42523289?v=4?s=100" width="100px;" alt="Glenn Arnold Barosen"/><br /><sub><b>Glenn Arnold Barosen</b></sub></a><br /><a href="#ideas-glennbarosen" title="Ideas, Planning, & Feedback">🤔</a> <a href="https://github.com/fremtind/jokul/pulls?q=is%3Apr+reviewed-by%3Aglennbarosen" title="Reviewed Pull Requests">👀</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/kristianulv23"><img src="https://avatars.githubusercontent.com/u/37188217?v=4?s=100" width="100px;" alt="Kristian Ulvund"/><br /><sub><b>Kristian Ulvund</b></sub></a><br /><a href="https://github.com/fremtind/jokul/commits?author=kristianulv23" title="Documentation">📖</a> <a href="https://github.com/fremtind/jokul/commits?author=kristianulv23" title="Code">💻</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

Dette prosjektet følger retningslinjene i spesifikasjonen [all-contributors](https://github.com/all-contributors/all-contributors). Vi setter pris på alle bidrag!
