import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { buildTheme } from "../buildTheme.js";
import { validateThemeFile } from "../validation/validateThemeFile.js";

export async function runBuild(args: string[]): Promise<number> {
    const { values, positionals } = parseArgs({
        args,
        allowPositionals: true,
        options: { out: { type: "string" } },
    });

    if (positionals.length !== 1) {
        throw new Error("Oppgi nøyaktig én temafil.");
    }

    const [themeFilePath] = positionals;
    const input: unknown = JSON.parse(await readFile(themeFilePath, "utf8"));
    const result = validateThemeFile(input);

    if (!result.valid) {
        throw new Error(result.errors.join("\n"));
    }

    const { theme } = result;
    const outputDir = resolve(values.out ?? join("dist", "themes", theme.name));
    const files = await buildTheme(theme);
    await mkdir(outputDir, { recursive: true });
    for (const { fileName, content } of files) {
        await writeFile(join(outputDir, fileName), content, "utf8");
    }
    console.log(`Skrev tema til ${outputDir}`);
    return 0;
}
