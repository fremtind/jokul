import {
    type JokulThemeFile,
    type ThemeFileValidationResult,
    validateThemeFile,
} from "@fremtind/jokul/theme";

/** Leser og validerer en temafil, slik den lastes ned fra temabyggeren. */
export async function readThemeFile(
    file: File,
): Promise<ThemeFileValidationResult> {
    try {
        return validateThemeFile(JSON.parse(await file.text()));
    } catch {
        return { valid: false, errors: ["Filen inneholder ikke gyldig JSON."] };
    }
}

/** Sann når temaene har like verdier, uavhengig av rekkefølgen på nøklene. */
export function isSameTheme(a: JokulThemeFile, b: JokulThemeFile): boolean {
    return isDeepEqual(a, b);
}

function isDeepEqual(a: unknown, b: unknown): boolean {
    if (Object.is(a, b)) {
        return true;
    }

    if (
        typeof a !== "object" ||
        typeof b !== "object" ||
        a === null ||
        b === null ||
        Array.isArray(a) !== Array.isArray(b)
    ) {
        return false;
    }

    const aRecord = a as Record<string, unknown>;
    const bRecord = b as Record<string, unknown>;
    const keys = Object.keys(aRecord).filter(
        (key) => aRecord[key] !== undefined,
    );

    return (
        keys.length ===
            Object.keys(bRecord).filter((key) => bRecord[key] !== undefined)
                .length &&
        keys.every((key) => isDeepEqual(aRecord[key], bRecord[key]))
    );
}
