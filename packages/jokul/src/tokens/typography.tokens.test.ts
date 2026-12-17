import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const tokens = JSON.parse(
    readFileSync("src/tokens/typography.tokens.json", "utf-8"),
);

describe("font.size", () => {
    // Absolutte fontstørrelser ignorerer tekststørrelsen brukeren har valgt i
    // nettleseren eller operativsystemet, mens spacing-tokenene våre er i rem
    // og skalerer. Da vokser avstandene uten at teksten følger etter. Se #6724.
    it("bruker relative enheter slik at teksten skalerer med brukerens innstilling", () => {
        const values = Object.values(tokens.font.size)
            .filter(
                (token): token is { value: Record<string, string> } =>
                    typeof token === "object" && token !== null,
            )
            .flatMap((token) => Object.values(token.value));

        expect(values.length).toBeGreaterThan(0);

        for (const value of values) {
            expect(value).toMatch(/rem$/);
        }
    });
});
