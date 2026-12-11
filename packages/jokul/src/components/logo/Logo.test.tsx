import { render, screen } from "@testing-library/react";
import React from "react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { Logo } from "./Logo.js";

const getSvg = (name = "Fremtind") => screen.getByRole("img", { name });

describe("Logo", () => {
    it("har «Fremtind» som tilgjengelig navn", () => {
        render(<Logo />);

        expect(getSvg()).toBeInTheDocument();
    });

    it("rendrer symbol og navnetrekk som standard", () => {
        render(<Logo />);

        expect(getSvg()).toHaveAttribute("viewBox", "0 0 384 50");
        expect(getSvg().querySelector("path")).toHaveAttribute(
            "d",
            expect.stringContaining("M366.239 41.5569C360.836 41.5569"),
        );
    });

    it("rendrer logosymbolet når isSymbol er satt", () => {
        render(<Logo isSymbol />);

        expect(getSvg()).toHaveAttribute("viewBox", "0 0 133 68");
        expect(getSvg().querySelector("path")).toHaveAttribute(
            "d",
            expect.stringContaining("M10.6289 68L39.7857 38.8693"),
        );
    });

    it("bruker innsendte klassenavn uten å miste rot-klassen", () => {
        render(<Logo className="min-logo" />);

        expect(getSvg()).toHaveClass("jkl-logo");
        expect(getSvg()).toHaveClass("min-logo");
    });

    it("gir hver logo sin egen id når flere rendres", () => {
        render(
            <>
                <Logo />
                <Logo isSymbol />
            </>,
        );

        const [first, second] = screen.getAllByRole("img");

        expect(first).toHaveAttribute("aria-labelledby");
        expect(first.getAttribute("aria-labelledby")).not.toEqual(
            second.getAttribute("aria-labelledby"),
        );
    });

    it("bruker innsendt id når den er oppgitt", () => {
        render(<Logo id="min-id" />);

        expect(getSvg()).toHaveAttribute("aria-labelledby", "min-id");
    });
});

describe("a11y", () => {
    it("logo should be a11y compliant", async () => {
        const { container } = render(<Logo />);
        const results = await axe(container);

        expect(results).toHaveNoViolations();
    });

    it("logosymbol should be a11y compliant", async () => {
        const { container } = render(<Logo isSymbol />);
        const results = await axe(container);

        expect(results).toHaveNoViolations();
    });
});
