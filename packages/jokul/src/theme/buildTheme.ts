import { basename } from "node:path";
import StyleDictionary from "style-dictionary";
import { createBrandConfig } from "../tokens/style-dictionary/config.js";
import "../tokens/style-dictionary/register.js";
import { convertThemeFileToTokens } from "./conversion/convertThemeFileToTokens.js";
import type { JokulThemeFile } from "./types.js";

export async function buildTheme(theme: JokulThemeFile) {
    const tokens = convertThemeFileToTokens(theme);
    const dictionary = new StyleDictionary({
        ...createBrandConfig({
            brand: theme.name,
            source: [],
            outputDir: ".",
            baseFontsModule: null,
        }),
        tokens: { color: tokens.color.color, font: tokens.typography.font },
    });
    const files = Object.entries(tokens).map(([kind, document]) => ({
        fileName: `${kind}.${theme.name}.tokens.json`,
        content: `${JSON.stringify(document, null, 4)}\n`,
    }));
    for (const { destination, output } of await dictionary.formatPlatform(
        "css",
    )) {
        if (!destination || typeof output !== "string")
            throw new Error("Mangler filnavn eller innhold for generert Sass.");
        files.push({ fileName: basename(destination), content: output });
    }
    return files;
}
