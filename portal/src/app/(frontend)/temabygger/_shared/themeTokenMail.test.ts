import { isThemeName, validateThemeFile } from "@fremtind/jokul/theme";
import { expect, it } from "vitest";
import { INITIAL_STATE } from "../_context/themeDraftReducer";
import { toThemeFile, toThemeName } from "./themeTokenMail";

it.each([
    ["Mitt tema", "mitt-tema"],
    ["  Mitt   Tema!  ", "mitt-tema"],
    ["mittTema", "mitttema"],
    ["Blåbær Ø", "blabaer-o"],
    ["Café Ørn", "cafe-orn"],
    ["SpareBank 1", "sparebank-1"],
    ["1881 Forsikring", "tema-1881-forsikring"],
    ["mitt-tema", "mitt-tema"],
    ["", "tema"],
    ["!!!", "tema"],
])("gjør %j om til %j", (name, expected) => {
    const themeName = toThemeName(name);

    expect(themeName).toBe(expected);
    expect(isThemeName(themeName)).toBe(true);
});

it("lager en gyldig temafil av et utkast med fritt navn", () => {
    const themeFile = toThemeFile({ ...INITIAL_STATE, name: "Mitt tema" });

    expect(themeFile.name).toBe("mitt-tema");
    expect(validateThemeFile(themeFile).valid).toBe(true);
});
