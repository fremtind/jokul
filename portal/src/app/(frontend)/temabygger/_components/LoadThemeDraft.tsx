"use client";

import { Message } from "@fremtind/jokul/message";
import type { JokulThemeFile } from "@fremtind/jokul/theme";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useThemeDraft } from "../_context/ThemeDraftContext.js";
import { StepCard } from "../_steps/StepCard.js";

/**
 * Åpner et tema fra `/temabygger?draft=` i fargesteget. Navigasjonen fjerner
 * parameteren, så den ikke overskriver senere endringer.
 */
export function LoadThemeDraft({ draft }: { draft: JokulThemeFile }) {
    const { dispatch, storageLoaded } = useThemeDraft();
    const router = useRouter();

    useEffect(() => {
        // Vent til utkastet fra localStorage er lastet, ellers overskriver det temaet.
        if (!storageLoaded) {
            return;
        }

        dispatch({ type: "SET_DRAFT", draft });
        router.replace("/temabygger/farger");
    }, [storageLoaded, dispatch, draft, router]);

    return (
        <StepCard>
            <Message variant="info">Laster inn tema</Message>
        </StepCard>
    );
}
