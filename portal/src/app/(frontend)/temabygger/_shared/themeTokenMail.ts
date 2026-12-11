import type { JokulThemeFile } from "@fremtind/jokul/theme";

const FALLBACK_THEME_NAME = "tema";

/**
 * Gjør et fritt valgt navn om til et gyldig temanavn (kebab-case som starter
 * med en bokstav), f.eks. «Mitt Tema» → `mitt-tema` og «Blåbær Ø» → `blabaer-o`.
 */
export function toThemeName(name: string): string {
    const kebab = name
        .toLowerCase()
        .replaceAll("æ", "ae")
        .replaceAll("ø", "o")
        // Skiller ut og fjerner aksenter (å → a, é → e).
        .normalize("NFD")
        .replace(/\p{M}/gu, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

    if (!kebab) {
        return FALLBACK_THEME_NAME;
    }

    return /^[a-z]/.test(kebab) ? kebab : `${FALLBACK_THEME_NAME}-${kebab}`;
}

/** Utkastet slik det skal leveres, med et gyldig temanavn. */
export function toThemeFile(draft: JokulThemeFile): JokulThemeFile {
    return { ...draft, name: toThemeName(draft.name) };
}

export function createThemeBlob(theme: JokulThemeFile): string {
    return `data:application/json;charset=utf-8,${encodeURIComponent(
        JSON.stringify(theme),
    )}`;
}
