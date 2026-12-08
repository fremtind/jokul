import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ThemeDraftProvider } from "../_context/ThemeDraftContext";
import { INITIAL_STATE } from "../_context/themeDraftReducer";
import { IdentityStep } from "./IdentityStep";

vi.mock("next/navigation", () => ({
    useSelectedLayoutSegments: () => ["identitet"],
}));

afterEach(cleanup);

function chooseFont(container: HTMLElement, name: string, label: string) {
    const select = container.querySelector<HTMLSelectElement>(
        `select[name="${name}"]`,
    );
    const group = select?.closest<HTMLElement>(".jkl-select");
    const option = group?.querySelector<HTMLButtonElement>(
        `button[role="option"][value="${label}"]`,
    );
    if (!select || !group || !option) {
        throw new Error(`Fant ikke valget ${label} i ${name}`);
    }

    fireEvent.click(option);

    return {
        value: select.value,
        buttonText: group.querySelector(".jkl-select__button")?.textContent,
    };
}

it("beholder fontvalget etter ett klikk", () => {
    const { container } = render(
        <ThemeDraftProvider initialDraft={INITIAL_STATE}>
            <IdentityStep />
        </ThemeDraftProvider>,
    );

    const regular = chooseFont(container, "regularFont", "Open Sans");
    expect(regular.value).toBe("Open Sans");
    expect(regular.buttonText).toContain("Open Sans");

    // Fana Sparebank og Fana Sparebank Display har samme family
    const display = chooseFont(
        container,
        "displayFont",
        "Fana Sparebank Display",
    );
    expect(display.value).toBe("Fana Sparebank Display");
    expect(display.buttonText).toContain("Fana Sparebank Display");
});
