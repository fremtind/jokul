export default {
    // Jøkul regner rot-fontstørrelsen som brukerens valgte tekststørrelse, og
    // melder siden inn i Dynamic Type på Apple-enheter. Både avstands- og
    // fontstørrelsestokens er relative og skalerer med den.
    "rule-selector-property-disallowed-list": [
        { "/^(html|:root)[^\\s>+~]*$/": ["font-size", "font"] },
        {
            message:
                "Ikke overstyr fontstørrelsen på html eller :root. Jøkul tolker rot-fontstørrelsen som tekststørrelsen brukeren selv har valgt, og skalerer både tekst og avstander etter den. Sett heller fontstørrelse på elementene som trenger det.",
        },
    ],
    "selector-class-pattern": [
        "[a-z-_]+",
        {
            message:
                "CSS-klasser skal følge BEM-standarden, og kan ikke inneholde store bokstaver, tall eller spesialtegn.",
        },
    ],
    "selector-max-specificity": "0,7,2",
    "selector-no-vendor-prefix": true,
    "selector-not-notation": "simple",
    "selector-pseudo-class-no-unknown": [
        true,
        {
            ignorePseudoClasses: ["extend"],
        },
    ],
    "selector-pseudo-element-no-unknown": [
        true,
        {
            ignorePseudoElements: ["ms-expand"],
        },
    ],
};
