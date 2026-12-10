import { describe, expect, it } from "vitest";
import { INITIAL_STATE } from "../_context/themeDraftReducer";
import { isSameTheme, readThemeFile } from "./themeFile";

const VALID_THEME = { ...INITIAL_STATE, name: "mitt-tema" };

function jsonFile(content: string) {
    const file = new File([content], "mitt-tema.json");
    // jsdom mangler Blob.text(), som alle moderne nettlesere har.
    Object.defineProperty(file, "text", {
        value: () => Promise.resolve(content),
    });
    return file;
}

describe("readThemeFile", () => {
    it("leser en gyldig temafil", async () => {
        const result = await readThemeFile(
            jsonFile(JSON.stringify(VALID_THEME)),
        );

        expect(result).toEqual({ valid: true, theme: VALID_THEME });
    });

    it("avviser ugyldig JSON", async () => {
        expect(await readThemeFile(jsonFile("{ ikke json"))).toEqual({
            valid: false,
            errors: ["Filen inneholder ikke gyldig JSON."],
        });
    });

    it("gir valideringsfeilene for et ugyldig tema", async () => {
        const result = await readThemeFile(
            jsonFile(JSON.stringify({ ...VALID_THEME, name: "Mitt tema" })),
        );

        expect(result).toEqual({
            valid: false,
            errors: [expect.stringContaining("`name`")],
        });
    });
});

describe("isSameTheme", () => {
    it("ser bort fra rekkefølgen på nøklene", () => {
        const { fonts } = INITIAL_STATE;
        const reordered = {
            ...INITIAL_STATE,
            fonts: { display: fonts.display, regular: fonts.regular },
        };

        expect(isSameTheme(reordered, INITIAL_STATE)).toBe(true);
    });

    it("skiller temaer med ulike verdier", () => {
        expect(isSameTheme(VALID_THEME, INITIAL_STATE)).toBe(false);
        expect(
            isSameTheme(
                { ...INITIAL_STATE, includeDarkMode: false },
                INITIAL_STATE,
            ),
        ).toBe(false);
    });
});
