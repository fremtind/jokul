import { type PointerEvent, useEffect, useRef } from "react";

// Samme verdier som interest-delay-start og -end i component-page-link.module.scss
const DELAY_START = 150;
const DELAY_END = 250;

// Firefox og Safari mangler Interest Invokers, så der åpner vi popoveren selv.
// Kortet havner da i top layer og får Esc og light-dismiss fra plattformen.
// WCAG 1.4.13 krever at det kan lukkes uten å flytte mus eller fokus, og kortet
// legger seg over brødtekst, så unntaket i kriteriet gjelder ikke.
// Gjerdet krever også anchor-name: uten forankring ville kortet havnet i et
// hjørne av vinduet, og da er det bedre å la det være skjult.
const needsFallback = () =>
    !CSS.supports("interest-delay-start", "0s") &&
    CSS.supports("anchor-name", "--a");

export const useInterestFallback = (popoverId: string) => {
    const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(
        undefined,
    );

    useEffect(() => () => clearTimeout(timeout.current), []);

    const schedule = (shouldOpen: boolean) => {
        if (!needsFallback()) return;

        clearTimeout(timeout.current);
        timeout.current = setTimeout(
            () => {
                const popover = document.getElementById(popoverId);
                if (!popover) return;

                if (shouldOpen === popover.matches(":popover-open")) return;

                if (shouldOpen) {
                    popover.showPopover();
                } else {
                    popover.hidePopover();
                }
            },
            shouldOpen ? DELAY_START : DELAY_END,
        );
    };

    // Berøringsskjermer har ingen hover, og et kort som rekker å åpne seg under
    // fingeren rett før navigasjonen skjer er bare i veien
    const show = (event: PointerEvent) => {
        if (event.pointerType !== "touch") schedule(true);
    };
    const hide = () => schedule(false);

    return {
        triggerProps: {
            onPointerEnter: show,
            onPointerLeave: hide,
            onFocus: () => schedule(true),
            onBlur: hide,
        },
        popoverProps: {
            onPointerEnter: show,
            onPointerLeave: hide,
        },
    };
};
