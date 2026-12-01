import { existsSync, readFileSync } from "node:fs";
import type { Config } from "style-dictionary/types";

import type { Brand } from "../../utilities/types.js";

export const PREFIX = "jkl";

export const jokulTokens: Config = {
    log: {
        verbosity: "default",
        warnings: "warn",
    },
    source: ["src/tokens/*.json"],
    preprocessors: ["jkl/inline-color-scheme-references"],
    platforms: {
        css: {
            transformGroup: "css",
            buildPath: "./src/styles/theme/",
            files: [
                {
                    filter: "isColorSchemeValue",
                    destination: "_color-scheme.scss",
                    format: "css/color-scheme",
                },
                {
                    filter: "isColorSchemeValue",
                    destination: "_color-mode.scss",
                    format: "css/color-mode",
                },
                {
                    filter: "isSizeValue",
                    destination: "_size.scss",
                    format: "css/size",
                },
                {
                    filter: "isDataThemeValue",
                    destination: "_data-theme.scss",
                    format: "css/data-theme",
                },
                {
                    filter: "isStaticToken",
                    destination: "_tokens.scss",
                    format: "css/theme-variables",
                    options: {
                        outputReferences: true,
                    },
                },
            ],
        },
        tailwind: {
            transformGroup: "css",
            buildPath: "./styles/",
            files: [
                {
                    destination: "tailwind.css",
                    format: "css/tailwind4",
                    options: { prefix: PREFIX },
                },
            ],
        },
        ts: {
            transformGroup: "typescript-css-var",
            buildPath: "./src/",
            files: [
                {
                    destination: "tokens.ts",
                    format: "javascript/esm",
                    filter: "isStaticToken",
                    options: {
                        minify: true,
                    },
                },
            ],
        },
        sass: {
            transformGroup: "scss-css-var",
            buildPath: "./src/styles/jkl/",
            files: [
                {
                    destination: "_tokens.scss",
                    format: "scss/map-deep",
                    filter: "isStaticToken",
                },
            ],
        },
    },
};

/**
 * Lager en separat CSS-config per brand for å bygge en egen SCSS-fil med et
 * komplett, brand-spesifikt fargesett basert på base tokens og brand tokens.
 */
export function createBrandConfig(brand: Brand): Config {
    const typographySource = `src/tokens/brands/typography.${brand}.tokens.json`;
    const typography = existsSync(typographySource)
        ? JSON.parse(readFileSync(typographySource, "utf8"))
        : undefined;
    // Eika-banktemaene deler foreløpig Eikas fontfiler for å unngå duplisering.
    const fontsFrom =
        typography?.$extensions?.["no.fremtind.jokul"]?.fontsFrom ?? brand;
    if (
        typeof fontsFrom !== "string" ||
        !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(fontsFrom)
    ) {
        throw new Error(`Ugyldig fontsFrom i ${typographySource}.`);
    }
    const brandSources = [
        `src/tokens/brands/color.${brand}.tokens.json`,
        typographySource,
    ].filter((source) => existsSync(source));

    return {
        ...jokulTokens,
        source: [...(jokulTokens.source ?? []), ...brandSources],
        platforms: {
            css: {
                ...jokulTokens.platforms?.css,
                buildPath: `./src/styles/theme/brands/${brand}/`,
                files: [
                    {
                        filter: "isColorSchemeValue",
                        destination: "_color-scheme.scss",
                        format: "css/color-scheme-brand",
                        options: {
                            selector: `[data-brand="${brand}"]`,
                        },
                    },
                    {
                        filter: "isBrandFontValue",
                        destination: "_fonts.scss",
                        format: "css/brand-fonts",
                        options: {
                            selector: `[data-brand="${brand}"]`,
                            // Relativt fra buildPath ovenfor til src/styles/theme/_fonts.scss
                            baseFontsModule: "../../fonts",
                            webfontsSubdir: `brands/${fontsFrom}`,
                            webfontsVarName: `webfonts-dir-${brand}`,
                        },
                    },
                    {
                        destination: "_index.scss",
                        format: "scss/brand-index",
                    },
                ],
            },
        },
    };
}
