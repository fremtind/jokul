import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import StyleDictionary from "style-dictionary";
import { isThemeName } from "../../theme/utils.js";
import { BRANDS } from "../../utilities/types.js";
import { createBrandConfig, jokulTokens } from "./config.js";
import "./register.js";

async function build() {
    console.log("Starting design token build...\n");

    console.log("⚙️ Building tokens (CSS, TypeScript, SCSS, and Tailwind v4)");
    const dictionary = new StyleDictionary(jokulTokens);
    await dictionary.buildAllPlatforms();

    for (const brand of BRANDS) {
        console.log(`⚙️ Building separate color output for brand "${brand}"`);
        const typographySource = `src/tokens/brands/typography.${brand}.tokens.json`;
        const typography = existsSync(typographySource)
            ? JSON.parse(await readFile(typographySource, "utf8"))
            : undefined;
        const fontsFrom =
            typography?.$extensions?.["no.fremtind.jokul"]?.fontsFrom ?? brand;
        if (!isThemeName(fontsFrom)) {
            throw new Error(`Ugyldig fontsFrom i ${typographySource}.`);
        }
        const source = [
            `src/tokens/brands/color.${brand}.tokens.json`,
            typographySource,
        ].filter((path) => existsSync(path));
        const brandDictionary = new StyleDictionary(
            createBrandConfig({
                brand,
                fontsFrom,
                source: [...(jokulTokens.source ?? []), ...source],
                outputDir: `./src/styles/theme/brands/${brand}`,
            }),
        );
        await brandDictionary.buildPlatform("css");
    }

    console.log("⚙️ Writing index file for brands");
    const forwards = BRANDS.map((brand) => `@forward "${brand}";`).join("\n");
    await writeFile(
        "./src/styles/theme/brands/_index.scss",
        `// Do not edit directly, this file was auto-generated.\n${forwards}\n`,
    );

    console.log("\nBuild complete.");
}

build();
