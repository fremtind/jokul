import { type JokulThemeFile, validateThemeFile } from "@fremtind/jokul/theme";

export const THEME_DRAFT_QUERY_PARAM = "draft";
export const THEME_DRAFT_VERSION = 1;

export type ThemeDraftPayload = {
    version: typeof THEME_DRAFT_VERSION;
    draft: JokulThemeFile;
};

export function createThemePreviewHref(draft: JokulThemeFile): string {
    const params = new URLSearchParams();
    const payload = {
        version: THEME_DRAFT_VERSION,
        draft,
    } satisfies ThemeDraftPayload;

    params.set(THEME_DRAFT_QUERY_PARAM, JSON.stringify(payload));

    return `/temabygger/forhandsvisning?${params.toString()}`;
}

/** Leser et serialisert utkast fra `?draft=`. Ugyldige verdier gir `undefined`. */
export function parseThemeDraftSearchParam(
    value: string | null | undefined,
): JokulThemeFile | undefined {
    if (!value) {
        return undefined;
    }

    try {
        return parseThemeDraftPayload(JSON.parse(value))?.draft;
    } catch {
        return undefined;
    }
}

// Brukes bare for å validere resten av utkastet, og lagres aldri.
const DRAFT_NAME_PLACEHOLDER = "utkast";

/**
 * Et utkast er et tema under arbeid. Navnet kan derfor være tomt eller
 * mangle kebab-case, mens resten av temaet må være gyldig.
 */
export function parseThemeDraftPayload(
    value: unknown,
): ThemeDraftPayload | undefined {
    if (!isRecord(value) || value.version !== THEME_DRAFT_VERSION) {
        return undefined;
    }

    const { draft } = value;
    if (!isRecord(draft) || typeof draft.name !== "string") {
        return undefined;
    }

    const validatedDraft = validateThemeFile({
        ...draft,
        name: DRAFT_NAME_PLACEHOLDER,
    });

    if (!validatedDraft.valid) {
        return undefined;
    }

    return {
        version: THEME_DRAFT_VERSION,
        draft: { ...validatedDraft.theme, name: draft.name },
    };
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
