import assert from "node:assert/strict";
import test from "node:test";
import { transformImportPaths } from "../import-paths.mjs";
import { applyLogoTransforms } from "../transforms/logo.mjs";

test("fjerner animated, centered og title fra Logo", () => {
    const source = `
<Logo className="header__logo" animated={false} isSymbol={false} />
<Logo centered isSymbol title="Fremtind" />
`;

    const result = applyLogoTransforms(source);

    assert.match(
        result.text,
        /<Logo className="header__logo" isSymbol=\{false\} \/>/,
    );
    assert.match(result.text, /<Logo isSymbol \/>/);
    assert.equal(result.count, 3);
});

test("lar props som ikke er fjernet stå i fred", () => {
    const source = '<Logo isSymbol className="logo" id="logo" />';

    const result = applyLogoTransforms(source);

    assert.equal(result.text, source);
    assert.equal(result.count, 0);
});

test("rører ikke props med samme prefiks eller andre komponenter", () => {
    const source = `<Logo centeredOnMobile animatedLogo={true} />
<Illustration animated title="Et bilde" />`;

    const result = applyLogoTransforms(source);

    assert.equal(result.text, source);
    assert.equal(result.count, 0);
});

test("kjøres som del av standard-codemoden", () => {
    const result = transformImportPaths(
        '<Logo animated={false} isSymbol />\n',
        "/tmp/Header.tsx",
    );

    assert.equal(result.text, "<Logo isSymbol />\n");
    assert.equal(result.changed, true);
});

test("varsler om LogoStamp og tekst-paths", () => {
    const result = transformImportPaths(
        'import { LogoStamp, FraSB1ogDNB } from "@fremtind/jokul/logo";\n',
        "/tmp/Footer.tsx",
    );

    assert.equal(
        result.warnings.some((warning) => warning.includes("LogoStamp")),
        true,
    );
});
