import type { JokulThemeFont } from "@fremtind/jokul/theme";

export const FONT_OPTIONS: Record<string, JokulThemeFont> = {
    "inter-variable": {
        label: "Inter Variable",
        family: "'Jokul', 'Adjusted Arial Fallback', arial, sans-serif",
        weight: {
            normal: "400",
            bold: "600",
        },
    },
    "inter-variable-display": {
        label: "Inter Variable Display",
        family: "'Jokul Display', 'Adjusted Arial Display Fallback', arial, sans-serif",
        weight: {
            normal: "400",
            bold: "600",
        },
    },
    "fana-sparebank": {
        label: "Fana Sparebank",
        family: "Wigrum, sans-serif",
        weight: {
            normal: "400",
            bold: "700",
        },
    },
    "fana-sparebank-display": {
        label: "Fana Sparebank Display",
        family: "Wigrum, sans-serif",
        weight: {
            normal: "400",
            bold: "700",
        },
    },
    sparebank1: {
        label: "SpareBank 1",
        family: "'SpareBank 1', sans-serif",
        weight: {
            normal: "400",
            bold: "600",
        },
    },
    "sparebank1-display": {
        label: "SpareBank 1 Display",
        family: "'SpareBank 1 Display', sans-serif",
        weight: {
            normal: "400",
            bold: "600",
        },
    },
    "dnb-sans": {
        label: "DNB Sans",
        family: "'DNB Sans', sans-serif",
        weight: {
            normal: "400",
            bold: "500",
        },
    },
    "open-sans": {
        label: "Open Sans",
        family: "'Open Sans', sans-serif",
        weight: {
            normal: "400",
            bold: "600",
        },
    },
} as const satisfies Record<string, JokulThemeFont>;

export type FontOptionId = keyof typeof FONT_OPTIONS;
export type FontOption = (typeof FONT_OPTIONS)[FontOptionId];

function toFontSelectOption([id, option]: [FontOptionId, FontOption]) {
    const value = option.label || id;
    return { label: value, value };
}

export const REGULAR_FONT_SELECT_OPTIONS = Object.entries(FONT_OPTIONS)
    .filter(([name]) => !name.includes("display"))
    .map(toFontSelectOption);

export const DEFAULT_REGULAR_FONT_OPTION_ID: FontOptionId = "inter-variable";

export const DEFAULT_DISPLAY_FONT_OPTION_ID: FontOptionId =
    "inter-variable-display";

export const FONT_SELECT_OPTIONS =
    Object.entries(FONT_OPTIONS).map(toFontSelectOption);

export const DISPLAY_FONT_SELECT_OPTIONS =
    Object.entries(FONT_OPTIONS).map(toFontSelectOption);

/** Finner id-en til fonten som hører til en verdi fra font-selectene. */
export function getFontOptionIdByLabel(
    label: string,
): FontOptionId | undefined {
    return Object.entries(FONT_OPTIONS).find(
        ([id, option]) => (option.label || id) === label,
    )?.[0];
}
