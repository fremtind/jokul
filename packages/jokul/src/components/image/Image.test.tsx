import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { Image } from "./Image.js";

describe("Image", () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it("accepts regular sources", () => {
        const src = "test.jpg";

        render(<Image src={src} alt="" />);
        const image = screen.getByTestId("jkl-image__image");

        expect(image).toHaveAttribute("src", "test.jpg");
    });

    it("accepts source sets", () => {
        const src = "test.jpg";
        const srcSet = "test400.jpg 400w, test800.jpg 800w";

        render(<Image {...{ src, srcSet }} alt="" />);
        const image = screen.getByTestId("jkl-image__image");

        expect(image).toHaveAttribute("src", "test.jpg");
        expect(image).toHaveAttribute(
            "srcSet",
            "test400.jpg 400w, test800.jpg 800w",
        );
    });

    it("accepts alt text", () => {
        const altText = "Beskrivende tekst";

        render(<Image src="test.jpg" alt={altText} />);
        const image = screen.getByTestId("jkl-image__image");

        expect(image).toHaveAttribute("alt", altText);
    });

    it("markerer bildet som lastet når load fyrer", () => {
        render(<Image src="test.jpg" alt="Beskrivende tekst" />);
        const image = screen.getByTestId("jkl-image__image");

        expect(image.parentElement).toHaveClass("jkl-image--loading");

        fireEvent.load(image);

        expect(image.parentElement).not.toHaveClass("jkl-image--loading");
    });

    it("markerer bildet som lastet når det feiler", () => {
        render(<Image src="test.jpg" alt="Beskrivende tekst" />);
        const image = screen.getByTestId("jkl-image__image");

        fireEvent.error(image);

        expect(image.parentElement).not.toHaveClass("jkl-image--loading");
    });

    it("planlegger ingen timere og lar ingen stå igjen etter unmount", () => {
        vi.useFakeTimers();

        const { unmount } = render(<Image src="test.jpg" alt="" />);

        vi.advanceTimersByTime(1000);
        expect(vi.getTimerCount()).toBe(0);

        unmount();

        vi.advanceTimersByTime(1000);
        expect(vi.getTimerCount()).toBe(0);
    });

    it("fjerner event listeners ved unmount", () => {
        const { unmount } = render(<Image src="test.jpg" alt="" />);
        const image = screen.getByTestId("jkl-image__image");
        const removeEventListener = vi.spyOn(image, "removeEventListener");

        unmount();

        expect(removeEventListener).toHaveBeenCalledWith(
            "load",
            expect.any(Function),
        );
        expect(removeEventListener).toHaveBeenCalledWith(
            "error",
            expect.any(Function),
        );
    });

    it("is a11y compliant", async () => {
        const { container } = render(
            <Image
                src="test.jpg"
                srcSet="test400.jpg 400w, test800.jpg 800w"
                alt=""
            />,
        );
        const results = await axe(container);

        expect(results).toHaveNoViolations();
    });
});
