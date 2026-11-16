"use client";

import type { JokulThemeFile } from "@fremtind/jokul/theme";
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useReducer,
    useRef,
    useState,
} from "react";
import { useActiveStep } from "../_hooks/useActiveStep";
import { useUndoRedoShortcuts } from "../_hooks/useUndoRedoShortcuts";
import { getStoredThemeDraft } from "../_storage/themeDraftStorage";
import { useThrottledStorageSync } from "../_storage/useThrottledStorageSync";
import {
    type ThemeDraftHistoryAction,
    initializeHistory,
    themeDraftHistoryReducer,
} from "./themeDraftHistory";
import { INITIAL_STATE, type ThemeDraftAction } from "./themeDraftReducer";
import type { ThemeDraftContextState, ThemeDraftProviderProps } from "./types";

export type { ThemeDraftAction };

const DRAFT_SAVE_DELAY_MS = 250;
const STEP_ORDER: Record<string, number> = {
    identitet: 0,
    grunnfarge: 1,
    farger: 2,
    "farger/morkt": 3,
    innsending: 4,
};

const ThemeDraftContext = createContext<ThemeDraftContextState | null>(null);

function initializeDraft(initialDraft?: JokulThemeFile) {
    return initialDraft ?? INITIAL_STATE;
}

export function ThemeDraftProvider({
    children,
    initialDraft,
}: ThemeDraftProviderProps) {
    const [history, dispatchToHistory] = useReducer(
        themeDraftHistoryReducer,
        initialDraft,
        (draft) => initializeHistory(initializeDraft(draft)),
    );
    const draft = history.present;
    // Hver handling merkes med steget den ble gjort i. En ref lar dispatch
    // beholde samme identitet når brukeren navigerer mellom steg.
    const activeStep = useActiveStep();
    const activeStepRef = useRef(activeStep);
    activeStepRef.current = activeStep;
    const dispatch = useCallback(
        (action: ThemeDraftHistoryAction) =>
            dispatchToHistory({ ...action, scope: activeStepRef.current }),
        [],
    );
    const [previousStep, setPreviousStep] = useState(activeStep);
    const [storageLoaded, setStorageLoaded] = useState(false);

    // Juster historikken før children rendres med det nye steget.
    if (activeStep !== previousStep) {
        setPreviousStep(activeStep);
        if (
            activeStep &&
            previousStep &&
            STEP_ORDER[activeStep] > STEP_ORDER[previousStep]
        ) {
            dispatch({ type: "RESET_HISTORY" });
        }
    }

    // Last inn lagret utkast fra localStorage ved mount når route ikke har et eksplisitt draft
    useEffect(() => {
        if (initialDraft) {
            setStorageLoaded(true);
            return;
        }

        const stored = getStoredThemeDraft();
        if (stored) {
            dispatch({ type: "SET_DRAFT", draft: stored });
        }
        setStorageLoaded(true);
    }, [initialDraft, dispatch]);

    useUndoRedoShortcuts(history, dispatch, activeStep);

    useThrottledStorageSync(
        draft,
        storageLoaded && initialDraft === undefined,
        DRAFT_SAVE_DELAY_MS,
    );

    const value = useMemo<ThemeDraftContextState>(
        () => ({
            draft,
            dispatch,
            storageLoaded,
        }),
        [draft, dispatch, storageLoaded],
    );

    return (
        <ThemeDraftContext.Provider value={value}>
            {children}
        </ThemeDraftContext.Provider>
    );
}

export function useThemeDraft() {
    const context = useContext(ThemeDraftContext);
    if (!context) {
        throw new Error("useThemeDraft må brukes innenfor ThemeDraftProvider");
    }
    return context;
}
