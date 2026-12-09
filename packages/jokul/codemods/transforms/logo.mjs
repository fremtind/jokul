// Props fjernet fra Logo med ny merkevare:
//   animated → fjernet, den nye logoen har ingen animasjon
//   centered → fjernet, symbolet er alltid sentrert i viewboksen
//   title    → fjernet, logoen heter alltid «Fremtind»

const REMOVED_PROPS = ["animated", "centered", "title"];

// Matcher en Logo-åpnings- eller selvlukkende tag.
// [^>]* er trygt i JSX fordi > i prop-verdier må escapes ({">"} eller &gt;).
const LOGO_TAG = /<Logo\b[^>]*>/g;

const REMOVED_PROP_PATTERNS = REMOVED_PROPS.map(
    (prop) =>
        new RegExp(
            `\\s+${prop}(?:=(?:"[^"]*"|'[^']*'|\\{(?:[^{}]|\\{[^{}]*\\})*\\}))?(?=\\s|/?>)`,
            "g",
        ),
);

export function applyLogoTransforms(text) {
    let count = 0;

    const next = text.replace(LOGO_TAG, (tag) =>
        REMOVED_PROP_PATTERNS.reduce(
            (currentTag, pattern) =>
                currentTag.replace(pattern, () => {
                    count++;
                    return "";
                }),
            tag,
        ),
    );

    return { text: next, count };
}
