import { describe, expect, it } from "vitest";
import { INITIAL_STATE } from "../_context/themeDraftReducer";
import {
    THEME_DRAFT_VERSION,
    createThemePreviewHref,
    parseThemeDraftPayload,
    parseThemeDraftSearchParam,
} from "./themeDraftPayload";

const payload = (draft: unknown) => ({ version: THEME_DRAFT_VERSION, draft });

describe("parseThemeDraftPayload", () => {
    it.each(["", "Mitt tema", "mittTema", "mitt-tema"])(
        "godtar utkast med navnet %j",
        (name) => {
            expect(
                parseThemeDraftPayload(payload({ ...INITIAL_STATE, name }))
                    ?.draft.name,
            ).toBe(name);
        },
    );

    it("avviser utkast uten navn som tekst", () => {
        expect(
            parseThemeDraftPayload(payload({ ...INITIAL_STATE, name: 1 })),
        ).toBeUndefined();
    });

    it("avviser utkast med ugyldige farger", () => {
        const colorTokens = {
            ...INITIAL_STATE.colorTokens,
            background: {
                ...INITIAL_STATE.colorTokens.background,
                page: { light: "rød", dark: "#000000" },
            },
        };

        expect(
            parseThemeDraftPayload(payload({ ...INITIAL_STATE, colorTokens })),
        ).toBeUndefined();
    });

    it("avviser ukjent versjon", () => {
        expect(
            parseThemeDraftPayload({ version: 0, draft: INITIAL_STATE }),
        ).toBeUndefined();
    });
});

it("leser utkastet fra en delt forhåndsvisningslenke", () => {
    const draft = { ...INITIAL_STATE, name: "Mitt tema" };
    const href = new URL(createThemePreviewHref(draft), "https://example.com");

    expect(parseThemeDraftSearchParam(href.searchParams.get("draft"))).toEqual(
        draft,
    );
});
