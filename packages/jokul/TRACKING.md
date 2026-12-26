# Sporing med data-track-attributter

Komponentene våre kommer ferdig utstyrt med noen `data-track-*`-attributter
i markup-en, så sporing blir enklere. Attributtene er bare vanlig
DOM-data. De funker med hva som helst som kan lese en attributt eller
lytte på et klikk, ikke bare GTM eller Mixpanel. Her er hva vi gjør, og
hvordan du drar nytte av det.

> **Dette forutsetter:** at du skrur på Mixpanel sin `autocapture`, eller
> setter opp GTM med auto-event-triggere. Sporer teamet ditt i dag
> manuelt (egne `mixpanel.track(...)`-kall med egne event-navn, slik de
> fleste gjør), må du enten skru på autocapture i tillegg, eller lese
> attributtene selv i klikk-handleren din. Se
> [Les attributtene med egen kode](#les-attributtene-med-egen-kode) for
> det siste alternativet.

- [Hva spores, hvorfor og hvordan](#hva-spores-hvorfor-og-hvordan)
- [Les attributtene med egen kode](#les-attributtene-med-egen-kode)
- [Google Tag Manager](#google-tag-manager)
- [Mixpanel autocapture](#mixpanel-autocapture)
- [Samtykke](#samtykke)
- [Migrering til Jøkul 7](#migrering-til-jøkul-7)

## Hva spores, hvorfor og hvordan?

Disse `data-track-*`-attributtene dukker opp i DOM-en på alle komponenter:

| Attributt | Beskrivelse |
|---|---|
| `data-track-component-name` | Navnet på komponenten, f.eks. `"Button"` eller `"Checkbox"`. |
| `data-track-label` | Menneskelig lesbar. Hentet fra knappetekst, label, eller lignende. |
| `data-track-id` | Samme som label, men kan overskrives for å kunne differansiere knappene i tilfeller hvor det er mange med samme label. |

### Overstyre defaultene

Du kan overstyre alle sporingsattributtene.

Tekststrenger og tall i `children` eller `label` brukes som standardverdi for
`data-track-label` og `data-track-id`. For React-elementer og arrayer settes ingen
standardverdi. Sett attributtene selv ved behov:

```tsx
<Card
    data-track-id="kjop-forsikring"
    data-track-label="Kjøp forsikring"
>
    <Title>Kjøp forsikring</Title>
    <Text>Finn riktig dekning.</Text>
</Card>
```


Sett attributtet rett i JSX-en, slik du ville gjort på en komponent
utenfor Jøkul:

```tsx
<Button data-track-id="hovedknapp-kjop" variant="primary">
    Kjøp
</Button>
```

Eller bruk `trackingProps`-propen, som er en snarvei for de samme attributtene:

```tsx
<Checkbox trackingProps={{ id: "godta-vilkar" }} name="vilkar" value="godtatt">
    Jeg godtar vilkårene
</Checkbox>
```

```tsx
<TextInput trackingProps={{ id: "epost-felt" }} label="E-post" name="email" />
```

**Et attributt satt direkte vinner alltid** – over både defaulten vår og
`trackingProps`-propen. Det gjelder uansett hvilken komponent det er, så du kan
holde deg til én konvensjon på tvers av egne og Jøkuls komponenter.

> `data-track-component-name` kan også overstyres, men vi anbefaler å la
> den være: den identifiserer komponenten på tvers av hele Fremtind, og
> overstyrer du den forsvinner komponenten fra felles dashbord. Vi bruker
> den selv når en komponent bygger på en annen – `Help` rendrer en
> `Button`, men rapporterer `Help`.

### Hvilke komponenter spores, og hva spores?

Tabellen under viser komponentene som har `trackingProps`-prop i dag: hvor
`data-track-label`/`data-track-id` henter default-verdien sin fra, og
hvilke ekstra attributter som følger med. `data-track-component-name` er
alltid med.

Ikke alle komponenter har en naturlig tekstkilde å hente label/id fra. Der det mangler står det bare en strek (–).

| Komponent | `COMPONENT_NAMES`-nøkkel | `data-track-label`/`-id` hentes fra | Ekstra attributter |
|---|---|---|---|
| Autosuggest | `Autosuggest` | `label`-prop | `data-track-variant`, `data-track-open`, `data-track-max-number-of-hits` |
| BreadcrumbItem | `Breadcrumb` | `children` | `data-track-last-element` |
| Button | `Button` | `children` | `data-track-variant` |
| Card | `Card` | `children` | `data-track-padding`, `data-track-outlined`, `data-track-clickable` |
| Checkbox | `Checkbox` | `children` | `data-track-selected`, `data-track-indeterminate`, `data-track-inline` |
| CheckboxPanel | `CheckboxPanel` | `label`-prop | `data-track-panel-type`, `data-track-always-open`, `data-track-amount` |
| Chip | `Chip` | `children` | `data-track-variant` |
| Combobox | `Combobox` | `label`-prop | `data-track-has-tag-hover` |
| CookieConsent | `CookieConsent` | – | `data-track-blocking` |
| Countdown | `Countdown` | – | `data-track-from`, `data-track-paused` |
| DateInput | `DateInput` | `label`-prop | `data-track-min-date`, `data-track-max-date` |
| Expander (header) | `Expander` | `children` | `data-track-open`, `data-track-expand-direction` |
| ExpandablePanel (container) | `Expander` | – | `data-track-outlined` |
| Feedback | `Feedback` | `mainQuestionProps.label` | `data-track-question-type` |
| File | `File` | `fileName` | `data-track-state`, `data-track-variant`, `data-track-file-size` |
| FileInput | `FileInput` | – | `data-track-accept`, `data-track-multiple`, `data-track-variant` |
| Help | `Help` | `buttonText`-prop | `data-track-placement`, `data-track-icon-position`, `data-track-show-button-text` |
| Icon | `Icon` | – | `data-track-variant` |
| InputGroup | `InputGroup` | `label`-prop | `data-track-inline` |
| InputPanel (RadioPanel) | `RadioPanel` | `label`-prop | `data-track-panel-type`, `data-track-always-open`, `data-track-amount` |
| Link | `Link` | `children` | `data-track-external` |
| Loader | `Loader` | `textDescription`-prop | `data-track-variant` |
| Menu | `Menu` | – | `data-track-placement`, `data-track-open-on-hover`, `data-track-open` |
| Message | `Message` | `children` | `data-track-dismissed`, `data-track-full-width` |
| Modal (ModalContainer) | `Modal` | – | `data-track-placement`, `data-track-slide-in` |
| NavLink | `NavLink` | `children` | `data-track-active`, `data-track-back` |
| NumberInput | `NumberInput` | `label`-prop | `data-track-stepper`, `data-track-align`, `data-track-width` |
| Pagination | `Pagination` | – | `data-track-current-page`, `data-track-number-of-pages` |
| Popover | `Popover` | – | `data-track-placement`, `data-track-open` |
| ProgressBar | `ProgressBar` | `title`-prop (kun label, ikke id) | `data-track-value`, `data-track-max-value` |
| RadioButton | `RadioButton` | `label`/`children` | `data-track-selected` |
| Search | `Search` | `label`-prop | *(ingen ekstra sentrale props. `data-track-value` er bevisst utelatt, se personvernseksjonen)* |
| Select | `Select` | `label`-prop | `data-track-multiple`, `data-track-searchable` |
| SystemMessage | `SystemMessage` | `children` | `data-track-dismissed`, `data-track-max-content-width` |
| Table | `Table` | `caption`-prop (streng) | `data-track-collapse-to-list` |
| Tabs | `Tabs` | – | `data-track-default-tab` |
| Tag | `Tag` | `children` | `data-track-variant` |
| TextArea | `TextArea` | `label`-prop | `data-track-rows`, `data-track-auto-expand` |
| TextInput | `TextInput` | `label`-prop | `data-track-input-type`, `data-track-max-length` |
| Toast (ToastRegion) | `Toast` | – | `data-track-placement`, `data-track-max-visible-toasts` |
| ToggleSwitch | `ToggleSwitch` | `children` | *(ingen ekstra sentrale props)* |
| Tooltip | `Tooltip` | – | `data-track-placement`, `data-track-trigger-on`, `data-track-initial-open` |
| Typography (Text) | `Typography` | `children` (streng) | `data-track-size`, `data-track-bold`, `data-track-subdued` |
| Typography (Title) | `Typography` | `children` (streng) | `data-track-size` |

Komponenter uten `trackingProps`-prop i dag (enten fordi det ikke er noen
gode props å hente ut uten ekstra transformasjonslogikk, eller fordi de
er rent presentasjonsmessige):
`IconButton`, `Image`, `LinkList`, `List`, `Logo`, `SummaryTable`,
`TableOfContents`, `SegmentedControl`, `ToggleSlider`, `DescriptionList`,
`Flex`, `Autosuggest`-forslagslisten (`Suggestion`), `Breadcrumb`
(containeren. `BreadcrumbItem` har trackingProps).

> **Unntak: `Autosuggest`.** Den videresender ikke egne DOM-attributter
> til inndata-elementet, så der virker verken `trackingProps.extra` eller
> `data-track-*` satt direkte – bare `trackingProps.id`. Komponenten er
> utdatert og skal erstattes av `Select`, så vi fikser den ikke.

> **Icon dukker opp overalt.** `Icon` brukes dekorativt i mange andre
> komponenter (f.eks. som `aria-hidden`-ikon i `Button`), så det er helt
> normalt å se et nøstet `data-track-component-name="Icon"` på et
> barn-element inni en komponent som allerede spores.

### Oppslagstabell: hva betyr hvert attributt?

Tabellen over er sortert på komponent, for deg som skal *legge på* sporing.
Denne er sortert på attributt, for deg som sitter med et event i
analyseverktøyet og lurer på hva `$el_attr__data-track-stepper` egentlig var.
Lista finnes også i kode som `TRACKING_ATTRIBUTES`, se
[Mixpanel autocapture](#mixpanel-autocapture).

De tre første er med på alt som spores. Resten følger bare med på komponentene
i høyre kolonne.

| Attributt | Hva verdien er | Settes av |
|---|---|---|
| `data-track-component-name` | Navnet på komponenten, fra `COMPONENT_NAMES`. | Alle |
| `data-track-label` | Menneskelig lesbar tekst: knappetekst, feltlabel, filnavn. Settes bare når kilden er en streng eller et tall. | Alle med en tekstkilde |
| `data-track-id` | Stabil identifikator. Samme tekst som label om du ikke setter den selv. | Alle |
| `data-track-accept` | Filtypene feltet godtar (`accept`). | FileInput |
| `data-track-active` | Om lenken peker på siden brukeren står på. | NavLink |
| `data-track-align` | Om tallet står til venstre eller høyre i feltet. | NumberInput |
| `data-track-always-open` | Om panelet alltid viser innholdet sitt. Speiler en utdatert prop, se merknad under. | InputPanel, CheckboxPanel |
| `data-track-amount` | Prisen som vises til høyre i panelet. Settes av deg, se personvernseksjonen. | InputPanel, CheckboxPanel |
| `data-track-app-name` | Appen som bruker Jøkul. Ligger på `<html>`, ikke på elementet. | `CookieConsentProvider` |
| `data-track-auto-expand` | Om tekstområdet vokser med innholdet. | TextArea |
| `data-track-back` | Om lenken fører brukeren bakover. | NavLink |
| `data-track-blocking` | Om samtykkedialogen sperrer resten av siden. | CookieConsent |
| `data-track-bold` | Om teksten er uthevet. | Typography (Text) |
| `data-track-clickable` | Om hele kortet er klikkbart. | Card |
| `data-track-collapse-to-list` | Om tabellen går over til listevisning på smal skjerm. | Table |
| `data-track-current-page` | Sidetallet brukeren står på. | Pagination |
| `data-track-default-tab` | Indeksen til fanen som er valgt fra start. | Tabs |
| `data-track-dismissed` | Om meldingen er lukket. | Message, SystemMessage |
| `data-track-expand-direction` | Hvilken vei panelet utvider seg. | Expander |
| `data-track-external` | Om lenken går ut av appen. | Link |
| `data-track-file-size` | Størrelsen på filen. | File |
| `data-track-from` | Hva nedtellingen starter på. | Countdown |
| `data-track-full-width` | Om meldingen går i full bredde. | Message |
| `data-track-has-tag-hover` | Om de valgte verdiene viser full tekst i en tooltip ved hover. | Combobox |
| `data-track-icon-position` | Hvilken side av teksten hjelpeikonet står på. | Help |
| `data-track-indeterminate` | Om avkrysningsboksen står i mellomtilstand. | Checkbox |
| `data-track-initial-open` | Om tooltipen var åpen fra start. | Tooltip |
| `data-track-inline` | Om feltene ligger på rad i stedet for under hverandre. | Checkbox, InputGroup |
| `data-track-input-type` | `type` på inndata-feltet, f.eks. `email` eller `tel`. | TextInput |
| `data-track-last-element` | Om brødsmulen er den siste, altså siden brukeren står på. | BreadcrumbItem |
| `data-track-max-content-width` | Maksbredden på innholdet. | SystemMessage |
| `data-track-max-date` | Seneste dato feltet godtar. | DateInput |
| `data-track-max-length` | Hvor mange tegn feltet godtar. | TextInput |
| `data-track-max-number-of-hits` | Hvor mange forslag som vises om gangen. | Autosuggest |
| `data-track-max-value` | Verdien som utgjør full framdriftslinje. | ProgressBar |
| `data-track-max-visible-toasts` | Hvor mange varsler som vises samtidig. | Toast |
| `data-track-min-date` | Tidligste dato feltet godtar. | DateInput |
| `data-track-multiple` | Om flere verdier eller filer kan velges. | FileInput, Select |
| `data-track-number-of-pages` | Totalt antall sider. | Pagination |
| `data-track-open` | Om panelet, popoveren, forslagslista eller menyen er åpen. | Autosuggest, Expander, Menu, Popover |
| `data-track-open-on-hover` | Om menyen åpnes av at markøren føres over. | Menu |
| `data-track-outlined` | Om komponenten har ramme i stedet for fylt bakgrunn. | Card, ExpandablePanel |
| `data-track-padding` | Luftnivået i kortet. | Card |
| `data-track-panel-type` | Om panelet oppfører seg som `radio` eller `checkbox`. | InputPanel, CheckboxPanel |
| `data-track-paused` | Om nedtellingen står stille. | Countdown |
| `data-track-placement` | Hvor elementet er plassert, eller er tiltenkt plassert. | Help, Menu, Modal, Popover, Toast, Tooltip |
| `data-track-question-type` | Spørsmålstypen: `radio`, `checkbox`, `text` eller `smiley`. | Feedback |
| `data-track-rows` | Høyden på tekstområdet, i rader. | TextArea |
| `data-track-searchable` | Om nedtrekkslista kan søkes i. | Select |
| `data-track-selected` | Om avkrysningsboksen eller radioknappen er valgt. | Checkbox, RadioButton |
| `data-track-show-button-text` | Om hjelpeknappen viser tekst ved siden av ikonet. | Help |
| `data-track-size` | Tekststørrelsen. | Typography (Text, Title) |
| `data-track-slide-in` | Om modalen glir inn fra siden. | Modal |
| `data-track-state` | Tilstanden til filen, f.eks. lastet opp eller feilet. | File |
| `data-track-stepper` | Om tallfeltet har plus- og minusknapper. | NumberInput |
| `data-track-subdued` | Om teksten er dempet. | Typography (Text) |
| `data-track-team` | Teamet som eier appen. Ligger på `<html>`, ikke på elementet. | `CookieConsentProvider` |
| `data-track-trigger-on` | Om tooltipen åpnes ved klikk eller hover. | Tooltip |
| `data-track-value` | Hvor langt framdriftslinja har kommet. | ProgressBar |
| `data-track-variant` | Variantnavnet, f.eks. `ghost` på en Button. | Autosuggest, Button, Chip, File, FileInput, Help, Icon, Loader, Tag |
| `data-track-width` | Bredden på tallfeltet. | NumberInput |

> **`data-track-always-open`** speiler `alwaysOpen`-propen, som er utdatert og
> ikke lenger har noen effekt på utseendet. Attributtet følger med så lenge
> propen finnes, men ikke bygg analyser på det.

#### Attributter som har byttet navn

Ni attributter het noe annet tidligere. Enten fordi to navn beskrev det samme,
eller — verre — fordi ett navn dekket to ulike ting, så en nedbrytning på
`data-track-max` blandet datoer og prosenter i samme kolonne.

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

Ingen props endret seg, så koden din fortsetter å virke. Det som ryker er
lagrede rapporter, GTM-utløsere og segmenter som filtrerer på de gamle navnene.
Setter du et av dem direkte i JSX for å overstyre defaulten, må du bytte navn
der også — ellers får du begge attributtene i DOM-en.

### Hvor i DOM-en havner attributtene?

Vi har to typer komponenter her, og de oppfører seg litt forskjellig.

**Interagerbare komponenter** (`Button`, `Checkbox`, `TextInput`,
`RadioButton`, `Select`, `DateInput`, `NumberInput`, `Search`, `Combobox`,
`Link`, `NavLink`, `ToggleSwitch`, `Expander`-headeren, `Help`-knappen, m.fl.)
er de brukeren faktisk klikker på, skriver i eller endrer. De får
attributtene rett på elementet som mottar klikket eller endringen
(`<input>`, `<button>`, `<a>` osv.). Aldri på en wrapper-`<div>` rundt.
Så slipper du å skrive egen JS (som `closest()`) for å finne dem i GTM
eller Mixpanel.

> Én ting verdt å vite: teksten sitter som regel i et eget `<span>` inni.
> `Button`, `Link`, `Help` (som bruker `Button` under panseret) og
> `Expander`-headeren pakker den synlige teksten i et barn-element
> (`jkl-button__text`, `jkl-link__content`, `jkl-expander__label`). Ikke
> rett i rot-elementet. Klikker du midt i teksten er det teknisk sett
> dette span'et som blir klikket. Ikke selve `<button>`/`<a>`-en.
> `data-track-*` ligger fortsatt bare på rot-elementet.
>
> Spiller det noen rolle? Som regel ikke. Mixpanel sin autocapture leter
> alltid oppover til nærmeste klikkbare stamfar (`<a>`, `<button>`,
> `<input>`, `<select>` eller `role="button"`) før den leser av
> attributter. Så den finner dem uansett hvor i teksten du klikker. GTM
> er litt mer kresen. Bruker du "matches CSS selector" i triggeren (som
> vi anbefaler under), sjekker GTM elementet og alt over det. Da går det
> fint. Prøver du i stedet å lese attributtene rett av `{{Click
> Element}}` uten CSS-selector (f.eks. en eksakt sammenligning, eller
> egen JS som bare ser på `ev.target`) kan du bomme når klikket traff
> tekst-span'en. Bruk `closest()` hvis du er usikker.

**Ikke-interagerbare komponenter** (`Countdown`, `CookieConsent`,
`Icon`, `Message`, `Modal`, `Pagination`, `Popover`, `ProgressBar`,
`SystemMessage`, `Table`, `Tabs`, `Tag`, `Toast`, `Tooltip`, `Typography`,
m.fl.) har ikke noe "element brukeren faktisk interagerer med". De er
rent informative, eller mottar aldri selv et klikk-/endre-event. Her
legger vi attributtene på komponentens hovedelement i stedet (det
elementet som best representerer komponenten i DOM-en. F.eks. `<table>`
for `Table`, root-`<div>` for `Toast`-regionen, `<span>` for `Tag`). Da
er de i hvert fall tilgjengelige for inspeksjon og andre
triggermekanismer (se under), selv om vanlig klikk-autocapture ikke
fanger dem.

> Unntaket er `Card`. Er den `clickable`, rendres den som en faktisk
> `<a>`/`<button>`-rot. Er den ikke det, er den bare en vanlig `<div>`.
> Uansett havner attributtene på rot-elementet. `Card` havner altså i
> "interagerbar"-bøtta når `clickable` er satt, og i
> "ikke-interagerbar" ellers.

#### Ikke-interagerbare komponenter trigger ikke events av seg selv

Mixpanel sin autocapture og GTM sine innebygde "Click"/"Change"-triggere
er bygget rundt faktiske DOM-events. Så `data-track-*` på en
ikke-interagerbar komponent genererer ikke noe event av seg selv. Uansett
hvor mange attributter som står der. De er bare kontekst som venter på
å bli lest. Ikke et event i seg selv. To vanlige måter å bruke dem på:

1. Som kontekst til en interaksjon i nærheten. Klikker du en knapp inni
   et `Card` eller en `Message`, fyrer `Button`-eventet som vanlig. Men
   du kan berike det med en Custom JavaScript-variabel i GTM (eller lese
   det manuelt før `mixpanel.track(...)`) som går oppover i DOM-treet
   med `closest("[data-track-component-name='Card']")`. For eksempel
   for å vite hvilket kort klikket skjedde i:

   ```js
   // GTM Custom JavaScript-variabel: "Nærmeste Card-kontekst"
   function () {
       var el = {{Click Element}}.closest("[data-track-component-name='Card']");
       return el ? el.getAttribute("data-track-label") : undefined;
   }
   ```

2. **Som grunnlag for et event appen sender selv.** Vil du spore at en
   `Countdown` gikk ut, at en `ProgressBar` nådde 100 %, eller at en
   `Toast` ble vist, må appen sende eventet selv (`dataLayer.push(...)`
   i GTM, eller `mixpanel.track(...)`) når tilstanden faktisk endrer
   seg. Det finnes jo ikke noe DOM-event å henge seg på. Du har som
   regel verdiene liggende som props likevel. Så det er ofte enklere å
   sende dem rett som event-properties enn å lese dem av DOM-en.
   `data-track-*`-attributtene er fortsatt nyttige for QA/feilsøking (se
   [Sjekk at attributtene finnes](#sjekk-at-attributtene-finnes)) og for
   `closest()`-oppslag som i eksempel 1.

## Hvordan legge på sporing av egne egenskaper (`extra`-propen)

Trenger teamet ditt å spore egne, prosjektspesifikke detaljer utover
dette, bruk `extra`. Typisk brukt til avtalenavn, produktkategori eller
lignende:

```tsx
<Button
    trackingProps={{
        id: "hovedknapp-kjop",
        extra: { avtale: "V20" },
    }}
    variant="primary"
>
    Kjøp
</Button>
```

Dette gir attributtet `data-track-avtale="V20"` i DOM-en. Hver nøkkel i
`extra` konverteres fra camelCase til kebab-case og blir
`data-track-<kebab-case-nøkkel>`. Verdiene kan være `string`, `number`
eller `boolean`.

> `extra` er ment for team-/prosjektspesifikke behov som ikke er dekket
> av Jøkuls faste felt. Unngå navn som kolliderer med de faste feltene
> (`component-name`, `id`, `label`, `selected`, `variant`).

## Personvern: hva vi aldri sporer

Jøkul sporer hvilken komponent brukeren interagerte med. Aldri hva
brukeren skrev inn.

For `TextInput` betyr det konkret:

```tsx
<TextInput label="Fødselsnummer" name="fnr" value="12345678901" />
```

gir disse attributtene i DOM-en:

```html
<input
    data-track-component-name="Text Input"
    data-track-label="Fødselsnummer"
    data-track-id="Fødselsnummer"
/>
```

`data-track-label` er altså labelen på feltet, ikke innholdet. Det
brukeren skriver inn blir aldri et sporingsattributt. Det finnes ikke
engang en prop som slår det på.

| Spores | Spores ikke |
|---|---|
| Komponentnavn | Inntastet tekst |
| Label/knappetekst | Tall- og datoverdier |
| Om et valg er huket av | Filnavn og filinnhold |

### Ditt ansvar ved bruk av `extra` og `id`

Jøkuls defaults er trygge. Men `extra` og `id` fyller du selv ut. Ikke
legg personopplysninger der:

```tsx
// ❌ Ikke gjør dette
<Button trackingProps={{ id: "kjop", extra: { kundeNr: "01019012345" } }}>Kjøp</Button>

// ✅ Bruk ikke-identifiserende verdier
<Button trackingProps={{ id: "kjop", extra: { produktkategori: "bilforsikring" } }}>Kjøp</Button>
```

Husk også at `data-track-label` hentes fra synlig tekst. Inneholder
knappe- eller labelen personopplysninger, f.eks.
`"Slett konto 1234.56.78901"`, havner det rett i sporingen. Bruk `id`
i stedet. Vurder også om labelen bør formuleres annerledes.

Du trenger ikke være redd for å ødelegge sporingen ved et uhell heller.
Jøkuls egne attributter vinner alltid over `extra`. Lager `extra` ved et
uhell samme attributt-navn som et av Jøkuls egne (f.eks. `componentName`
eller `label`), blir det ganske enkelt ignorert. Jøkuls verdi blir
stående, ikke din.

## Les attributtene med egen kode

GTM og Mixpanel autocapture er to oppskrifter under, ikke en
forutsetning. Attributtene er bare vanlig DOM-data, så sporer teamet
ditt allerede manuelt (f.eks. et eget `mixpanel.track(...)`-kall i en
`onClick`), kan du lese dem rett derfra i stedet for å sette opp
autocapture:

```ts
function onButtonClick(event: React.MouseEvent) {
    const el = (event.target as HTMLElement).closest(
        "[data-track-component-name]",
    );
    if (!el) return;

    mixpanel.track("button_klikket", {
        komponent: el.getAttribute("data-track-component-name"),
        label: el.getAttribute("data-track-label"),
        id: el.getAttribute("data-track-id"),
    });
}
```

`closest()` sørger for at det funker selv om du klikket på tekst-spannet
inni knappen, ikke roten. Samme mønster funker med hvilket som helst
analyseverktøy, ikke bare Mixpanel.

## Google Tag Manager

GTM fanger ikke `data-*`-attributter automatisk, men du setter opp dette
én gang, så gjelder det for alle Jøkul-komponenter i appen.

### 1. Lag variablene

**Variabler → Ny → Auto-Event Variable** (type `DOM Attribute`) – én per
attributt du vil hente fra elementet brukeren interagerer med:

| Variabelnavn | Attribute Name |
|---|---|
| `DT - component-name` | `data-track-component-name` |
| `DT - label` | `data-track-label` |
| `DT - id` | `data-track-id` |

Som nevnt over ligger attributtene alltid på rot-elementet. Bruker du
"matches CSS selector" i triggeren (se under), trenger du ingen
`closest()`-oppslag eller andre fallbacks.

I tillegg trenger du to **Custom JavaScript**-variabler for app- og
teaminfo. De ligger på `<html>` og er ikke knyttet til et klikk,
så en vanlig Auto-Event Variable funker ikke der:

```js
// DT - app-name (tilsvarende for team)
function () {
    return document.documentElement.getAttribute("data-track-app-name");
}
```

### 2. Lag triggerne

- **Click – All Elements** med betingelsen
  `Click Element matches CSS selector` → `[data-track-component-name]`
- **Change** med samme CSS-selector, for skjemafelt

### 3. Lag tag'en

Send videre til `dataLayer` eller rett til f.eks. GA4, og koble den til
begge triggerne over:

```js
dataLayer.push({
    event: "jokul_component_interaction",
    component_name: "{{DT - component-name}}",
    component_label: "{{DT - label}}",
    component_id: "{{DT - id}}",
    app_name: "{{DT - app-name}}",
    team: "{{DT - team}}",
});
```

> `data-track-app-name` og `data-track-team` settes bare hvis du har
> gitt `CookieConsentProvider` en `appName` og `team`, og bare når
> brukeren har godtatt statistikk. Se
> [Hvilken samtykkekategori gjelder?](#hvilken-samtykkekategori-gjelder).

> Bruker du `extra`-propen, lager du bare en ny Auto-Event Variable med
> det tilsvarende attributtnavnet, f.eks. `data-track-avtale`.

## Mixpanel autocapture

Mixpanel fanger `data-*`-attributter **bare hvis du ber om det**. Som standard
plukker autocapture opp `aria-label`, `aria-labelledby`, `aria-describedby`,
`href`, `name`, `role`, `title` og `type` — og ingenting annet. Attributtene
våre må navngis eksplisitt i `capture_extra_attrs`, og det finnes ingen
wildcard: `data-track-*` som mønster virker ikke. Står den lista tom, får du
klikk-events helt uten spor av hvilken komponent som ble klikket.

Derfor eksporterer vi navnene, så du slipper å vedlikeholde lista selv.

### 1. Slå på autocapture, og registrer app/team

```ts
import { TRACKING_ATTRIBUTES } from "@fremtind/jokul/metadata";
import mixpanel from "mixpanel-browser";

mixpanel.init("DITT_PROSJEKT_TOKEN", {
    autocapture: {
        capture_extra_attrs: TRACKING_ATTRIBUTES,
    },
});

const root = document.documentElement;
mixpanel.register({
    app_name: root.getAttribute("data-track-app-name"),
    team: root.getAttribute("data-track-team"),
});
```

Super-properties henger seg automatisk på alle events. Attributtene for app og
team ligger på `<html>`, som aldri er elementet brukeren klikker på, så de
fanges ikke av `capture_extra_attrs` heller — de må registreres slik som over.

> **Rekkefølge:** attributtene settes først når brukeren har godtatt
> statistikk. Kjør `register` etter at samtykket er i boks. Gjerne
> samme sted som du initialiserer Mixpanel. Se
> [Hvilken samtykkekategori gjelder?](#hvilken-samtykkekategori-gjelder).

### 2. Slik ser et event ut

Et klikk på

```tsx
<Button trackingProps={{ id: "hovedknapp-kjop" }} variant="primary">
    Kjøp
</Button>
```

gir et `[Auto] Element Click`-event med blant annet:

```json
{
    "$el_attr__data-track-component-name": "Button",
    "$el_attr__data-track-label": "Kjøp",
    "$el_attr__data-track-id": "hovedknapp-kjop",
    "app_name": "mine-sider",
    "team": "Mitt Team"
}
```

> `extra`-propen gir vanlige `data-track-*`-attributter, men siden vi ikke
> kjenner navnene dine må du legge dem til i `capture_extra_attrs` selv:
> `capture_extra_attrs: [...TRACKING_ATTRIBUTES, "data-track-avtale"]` gir deg
> `$el_attr__data-track-avtale`.

> **`$el_attr__*` kommer fra elementet som faktisk ble klikket.** Treffer
> brukeren et nøstet tekstelement inni komponenten — `.jkl-button__text` ligger
> to nivåer under `.jkl-button` — er det tekstelementet som er målet, og
> komponentens attributter havner i `$elements`-lista i stedet for som
> toppnivå-properties. Breakdowns i Mixpanel-UI-et går på toppnivået, så regn
> med at noen klikk mangler dem.

## Samtykke

### Hvilken samtykkekategori gjelder?

`statistics`. Be om den i `CookieConsentProvider`:

```tsx
<CookieConsentProvider
    functional
    statistics
    appName="mine-sider"
    team="Mitt Team"
>
    <App />
</CookieConsentProvider>
```

### Hvordan vet jeg om brukeren har samtykket?

Med `useCookieConsent`:

```tsx
import { useCookieConsent } from "@fremtind/jokul/cookie-consent";

const { consents } = useCookieConsent();
const harSamtykket = consents.statistics === "accepted";
```

`consents.statistics` kan være `"accepted"`, `"denied"` eller `null`
(ikke tatt stilling ennå). Verdien oppdaterer seg automatisk når
brukeren svarer i samtykkedialogen.

### Slik laster du Mixpanel etter samtykke, i praksis

Legg initialiseringen i en effekt som kjører når samtykket endrer seg:

```tsx
function Analytics() {
    const { consents } = useCookieConsent();

    useEffect(() => {
        if (consents.statistics !== "accepted") return;

        mixpanel.init("DITT_PROSJEKT_TOKEN", { autocapture: true });

        const root = document.documentElement;
        mixpanel.register({
            app_name: root.getAttribute("data-track-app-name"),
            team: root.getAttribute("data-track-team"),
        });
    }, [consents.statistics]);

    return null;
}
```

Plasser `<Analytics />` inne i `CookieConsentProvider`. Siden
`data-track-app-name` og `data-track-team` også først settes ved
samtykke, er dette riktig sted å lese dem.

### Hvordan gjør jeg det samme med GTM?

To alternativer:

1. **Consent Mode (anbefalt):** last containeren som vanlig, men send
   `analytics_storage: "denied"` som default og oppdater til
   `"granted"` når brukeren samtykker.
2. **Utsatt lasting:** injiser GTM-scriptet først når
   `consents.statistics === "accepted"`, etter samme mønster som
   Mixpanel-eksempelet over.

### Eksempel: GTM Consent Mode med `CookieConsentProvider`

Consent Mode består av to deler: **defaults** som settes før GTM lastes,
og **oppdateringer** som sendes når brukeren tar et valg.

#### 1. Sett defaults før GTM-scriptet

Dette må ligge i `index.html` (eller `app/layout.tsx` med
`dangerouslySetInnerHTML`) **over** GTM-snutten, ellers rekker containeren
å fyre av før defaultene er satt:

```html
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }

    gtag("consent", "default", {
        ad_storage: "denied",
        analytics_storage: "denied",
        functionality_storage: "denied",
        personalization_storage: "denied",
        security_storage: "granted",
        wait_for_update: 500,
    });
</script>
<!-- GTM-snutten kommer her -->
```

`wait_for_update` gir React-appen et lite vindu til å rekke å sende
`update` før taggene evalueres.

#### 2. Speil Jøkul-samtykket inn i Consent Mode

Lag en liten komponent som oversetter `consents` fra
[`useCookieConsent`](#hvordan-vet-jeg-om-brukeren-har-samtykket) til
Consent Mode-signaler:

```tsx
import { useEffect } from "react";
import { useCookieConsent } from "@fremtind/jokul/cookie-consent";
import type { ConsentState } from "@fremtind/jokul/cookie-consent";

const tilConsentMode = (state: ConsentState | undefined) =>
    state === "accepted" ? "granted" : "denied";

export function ConsentModeSync() {
    const { consents } = useCookieConsent();

    useEffect(() => {
        // Ikke send update før brukeren faktisk har tatt stilling
        if (consents.statistics === null && consents.functional === null) {
            return;
        }

        window.gtag?.("consent", "update", {
            analytics_storage: tilConsentMode(consents.statistics),
            functionality_storage: tilConsentMode(consents.functional),
            personalization_storage: tilConsentMode(consents.functional),
        });
    }, [consents.statistics, consents.functional]);

    return null;
}
```

#### 3. Koble det sammen

```tsx
<CookieConsentProvider
    functional
    statistics
    appName="mine-sider"
    team="Mitt Team"
>
    <ConsentModeSync />
    <App />
    <CookieConsent aboutPage="/personvern" />
</CookieConsentProvider>
```

Det er alt. Når brukeren svarer i dialogen, oppdaterer
`CookieConsentProvider` context-verdien, effekten kjører og GTM får en
`consent update`. Trekker brukeren samtykket tilbake senere, går
signalet tilbake til `"denied"` helt automatisk. Ingen egen opprydding
nødvendig.

> **Merk:** `ad_storage` styres ikke av Jøkuls samtykkekategorier.
> Bruker du markedsføringstagger, må teamet ditt håndtere den kategorien
> selv.

### Hva skjer hvis brukeren trekker samtykket tilbake?

`consents.statistics` blir `"denied"`, og `data-track-app-name`/
`data-track-team` fjernes fra `<html>`. Du må selv stoppe videre
sporing. Bruk f.eks. `mixpanel.opt_out_tracking()` eller sett
`analytics_storage: "denied"` i GTM.

### Hvordan lar jeg brukeren endre valget sitt senere?

```tsx
const { openConsentModal } = useCookieConsent();

<Button onClick={openConsentModal}>Endre informasjonskapsler</Button>
```

## Migrering til Jøkul 7

`appName` og `team` på `CookieConsentProvider` er valgfrie i Jøkul 6,
men blir **påkrevd fra Jøkul 7** når `statistics` er satt. Det gir oss i
Jøkul-teamet et bedre datagrunnlag, f.eks. til å se hvilke team som
henger igjen i overgangen mellom versjoner.

Ingenting er påtvunget ennå. Sett dem gjerne allerede nå i v6, så slipper
du å tenke på det igjen når du oppgraderer til v7:

```tsx
<CookieConsentProvider
    statistics
    appName="mine-sider"
    team="Mitt Team"
>
    <App />
</CookieConsentProvider>
```

Mangler `appName`/`team` mens `statistics` er satt, får du en
konsoll-advarsel i utviklingsmiljøet allerede i v6. Den er bare en
påminnelse, ikke en feil. Appen din virker helt fint uten.

## Feilsøking

### Sjekk at attributtene finnes

Før du feilsøker GTM eller Mixpanel: åpne DevTools, inspiser elementet og
se etter `data-track-component-name`. Er det ikke der, har komponenten
ingen innebygd sporing ennå. Se
[Hva spores, hvorfor og hvordan](#hva-spores-hvorfor-og-hvordan).

Rask oversikt over alle sporede elementer på siden:

```js
document.querySelectorAll("[data-track-component-name]").length;
```

### Google Tag Manager

Bruk **Preview**-modus (Forhåndsvis-knappen i GTM):

1. Klikk på en Jøkul-komponent i appen.
2. Finn `Click`-eventet i venstre kolonne i Tag Assistant.
3. Åpne **Variables**-fanen og sjekk at `DT - component-name`,
   `DT - label` og `DT - id` har verdier.
4. Åpne **Tags**-fanen og bekreft at tag'en din står under «Tags Fired».

| Symptom | Sannsynlig årsak |
|---|---|
| Variablene er `undefined` | Attributtnavnet i Auto-Event Variable er feilstavet |
| Tag'en fyrer ikke | CSS-selectoren i triggeren matcher ikke `[data-track-component-name]` |
| `DT - app-name` er tom | `statistics`-samtykke mangler, eller Custom JavaScript-variabelen leser feil attributt |
| Ingenting skjer i det hele tatt | Consent Mode blokkerer. Sjekk `analytics_storage` under **Consent**-fanen |

### Mixpanel

Skru på debug-logging, så skrives hvert event til konsollen:

```ts
mixpanel.set_config({ debug: true });
```

Et vellykket klikk gir en logglinje med `[Auto] Element Click` og alle
`$el_attr__data-track-*`-propertyene. Mangler de, er det som regel én av
disse:

| Symptom | Sannsynlig årsak |
|---|---|
| Ingen `[Auto]`-events | `autocapture: true` mangler i `init` |
| Events uten `$el_attr__data-track-*` | Du klikket på et barn-element uten attributtene. Sjekk at komponenten faktisk setter dem |
| `app_name` mangler | `mixpanel.register` kjørte før samtykke, da `<html>`-attributtene ennå ikke var satt |

Sjekk de registrerte super-propertiene direkte:

```js
mixpanel.get_property("app_name");
```

### Samtykke

Nullstill samtykket for å teste flyten på nytt. Slett cookien
`fremtind-cookie-consent` i DevTools → Application → Cookies, og last
siden på nytt.

> **Husk:** skru av `debug` og Preview-modus før du går til produksjon.
