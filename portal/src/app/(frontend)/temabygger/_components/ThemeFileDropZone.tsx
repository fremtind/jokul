"use client";

import { Button } from "@fremtind/jokul/button";
import {
    Modal,
    ModalActions,
    ModalBody,
    ModalCloseButton,
    ModalContainer,
    ModalHeader,
    ModalOverlay,
    ModalTitle,
    useModal,
} from "@fremtind/jokul/modal";
import type { JokulThemeFile } from "@fremtind/jokul/theme";
import { useToast } from "@fremtind/jokul/toast";
import { Text } from "@fremtind/jokul/typography";
import { useRouter } from "next/navigation";
import {
    type DragEvent,
    type ReactNode,
    useEffect,
    useRef,
    useState,
} from "react";
import { useThemeDraft } from "../_context/ThemeDraftContext";
import { INITIAL_STATE } from "../_context/themeDraftReducer";
import { useActiveStep } from "../_hooks/useActiveStep";
import { isSameTheme, readThemeFile } from "../_shared/themeFile";
import styles from "./theme-file-drop-zone.module.scss";

const MAX_ERRORS_IN_TOAST = 3;
const CONFIRM_TITLE = "Erstatte temaet ditt?";
// Disse stegene lager et nytt tema. Et innlastet tema åpnes derfor i
// fargesteget, så brukeren ikke tror at «Sett i gang» nullstiller det.
const STEPS_BEFORE_COLORS = ["identitet", "grunnfarge"];

// Tekst og lenker som dras skal ikke vise dropsonen, bare filer.
function hasFiles(dataTransfer: DataTransfer | null) {
    return Array.from(dataTransfer?.types ?? []).includes("Files");
}

const handleFileDrag =
    (handler: (event: DragEvent) => void) => (event: DragEvent) => {
        if (!hasFiles(event.dataTransfer)) {
            return;
        }
        event.preventDefault();
        handler(event);
    };

export function ThemeFileDropZone({ children }: { children: ReactNode }) {
    const { draft, dispatch } = useThemeDraft();
    const activeStep = useActiveStep();
    const router = useRouter();
    const { add: addToast } = useToast();
    const [confirmModal, confirmModalConfig] = useModal({
        title: CONFIRM_TITLE,
    });
    const [pendingTheme, setPendingTheme] = useState<JokulThemeFile>();
    const [isDragging, setIsDragging] = useState(false);
    // dragenter og dragleave fyrer for hvert child element. Telleren hindrer at
    // dropsonen blinker når fila dras over innholdet.
    const dragDepthRef = useRef(0);

    // Unngå at nettleseren åpner filer som slippes utenfor dropsonen.
    useEffect(() => {
        const preventFileDrop = (event: globalThis.DragEvent) => {
            if (hasFiles(event.dataTransfer)) {
                event.preventDefault();
            }
        };

        window.addEventListener("dragover", preventFileDrop);
        window.addEventListener("drop", preventFileDrop);

        return () => {
            window.removeEventListener("dragover", preventFileDrop);
            window.removeEventListener("drop", preventFileDrop);
        };
    }, []);

    const applyTheme = (theme: JokulThemeFile) => {
        dispatch({ type: "SET_DRAFT", draft: theme });
        if (activeStep && STEPS_BEFORE_COLORS.includes(activeStep)) {
            router.push("/temabygger/farger");
        }
        addToast(
            {
                title: `Temaet "${theme.name}" er lastet inn`,
                content: "Du kan fortsette å redigere det her.",
            },
            { variant: "success" },
        );
    };

    const importThemeFiles = async (files: File[]) => {
        const [file] = files;
        if (!file) {
            return;
        }

        const result = await readThemeFile(file);
        if (!result.valid) {
            addToast(
                {
                    title: `Kunne ikke laste inn "${file.name}"`,
                    content: summarizeErrors(result.errors),
                },
                { variant: "error", timeout: "off" },
            );
            return;
        }

        if (files.length > 1) {
            addToast(
                {
                    content: `Bare ett tema kan redigeres av gangen. Bruker "${file.name}".`,
                },
                { variant: "info" },
            );
        }

        if (
            isSameTheme(draft, INITIAL_STATE) ||
            isSameTheme(draft, result.theme)
        ) {
            applyTheme(result.theme);
            return;
        }

        setPendingTheme(result.theme);
        confirmModal?.show();
    };

    const handleDragEnter = handleFileDrag(() => {
        dragDepthRef.current += 1;
        setIsDragging(true);
    });

    const handleDragOver = handleFileDrag((event) => {
        event.dataTransfer.dropEffect = "copy";
    });

    const handleDragLeave = handleFileDrag(() => {
        dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
        if (dragDepthRef.current === 0) {
            setIsDragging(false);
        }
    });

    const handleDrop = handleFileDrag((event) => {
        dragDepthRef.current = 0;
        setIsDragging(false);
        void importThemeFiles(Array.from(event.dataTransfer.files));
    });

    const { title, overlay, container, modal, closeButton } =
        confirmModalConfig;
    const closeConfirmModal = () => confirmModal?.hide();

    return (
        <>
            <div
                className={styles.dropZone}
                onDragEnter={handleDragEnter}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                {children}
                {isDragging && (
                    <div className={styles.overlay} aria-hidden>
                        <Text size="l">Slipp temafilen for å bruke den</Text>
                    </div>
                )}
            </div>
            <ModalContainer {...container}>
                <ModalOverlay {...overlay} onClick={closeConfirmModal} />
                <Modal {...modal}>
                    <ModalHeader>
                        <ModalTitle {...title}>{CONFIRM_TITLE}</ModalTitle>
                        <ModalCloseButton {...closeButton} />
                    </ModalHeader>
                    <ModalBody>
                        Temafilen "{pendingTheme?.name}" erstatter temaet du
                        jobber med nå. Det kan ikke angres.
                    </ModalBody>
                    <ModalActions>
                        <Button
                            data-color="error"
                            variant="primary"
                            onClick={() => {
                                if (pendingTheme) {
                                    applyTheme(pendingTheme);
                                }
                                closeConfirmModal();
                            }}
                        >
                            Erstatt tema
                        </Button>
                        <Button variant="ghost" onClick={closeConfirmModal}>
                            Avbryt
                        </Button>
                    </ModalActions>
                </Modal>
            </ModalContainer>
        </>
    );
}

// En ugyldig fargepalett kan gi mange feil. Vis de første og antallet resten.
function summarizeErrors(errors: string[]): string {
    const shown = errors.slice(0, MAX_ERRORS_IN_TOAST).join(" ");
    const remaining = errors.length - MAX_ERRORS_IN_TOAST;

    return remaining > 0 ? `${shown} (og ${remaining} feil til)` : shown;
}
