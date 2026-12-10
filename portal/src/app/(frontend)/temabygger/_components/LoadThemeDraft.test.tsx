import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import {
    ThemeDraftProvider,
    useThemeDraft,
} from "../_context/ThemeDraftContext";
import { INITIAL_STATE } from "../_context/themeDraftReducer";
import { setStoredThemeDraft } from "../_storage/themeDraftStorage";
import { LoadThemeDraft } from "./LoadThemeDraft";

const router = vi.hoisted(() => ({ replace: vi.fn() }));

vi.mock("next/navigation", () => ({
    useSelectedLayoutSegments: () => [],
    useRouter: () => router,
}));

afterEach(() => {
    cleanup();
    window.localStorage.clear();
});

function DraftName() {
    return <span data-testid="name">{useThemeDraft().draft.name}</span>;
}

it("åpner temaet fra lenken i fargesteget, framfor lagret utkast", () => {
    setStoredThemeDraft({ ...INITIAL_STATE, name: "lagret" });

    render(
        <ThemeDraftProvider>
            <LoadThemeDraft draft={{ ...INITIAL_STATE, name: "Mitt tema" }} />
            <DraftName />
        </ThemeDraftProvider>,
    );

    expect(screen.getByTestId("name").textContent).toBe("Mitt tema");
    expect(router.replace).toHaveBeenCalledWith("/temabygger/farger");
});
