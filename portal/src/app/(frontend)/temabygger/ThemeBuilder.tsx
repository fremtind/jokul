"use client";

import { Flex } from "@fremtind/jokul/flex";
import { ToastProvider } from "@fremtind/jokul/toast";
import { useSelectedLayoutSegments } from "next/navigation";
import type { ReactNode } from "react";
import { ThemeBuilderLayout } from "./_components/ThemeBuilderLayout";
import { ThemeFileDropZone } from "./_components/ThemeFileDropZone";
import { ThemePreviewControls } from "./_components/ThemePreviewControls";
import { ThemePreviewProvider } from "./_context/ThemePreviewContext";
import { ThemePreview } from "./_preview/ThemePreview";

type ThemeBuilderProps = {
    children: ReactNode;
};

export function ThemeBuilder({ children }: ThemeBuilderProps) {
    const segments = useSelectedLayoutSegments();
    const [activeSegment] = segments.filter(
        (segment) => !segment.startsWith("("),
    );

    return (
        <ToastProvider placement="left">
            <ThemeBuilderLayout>
                <ThemeBuilderLayout.Form>
                    <ThemeFileDropZone>{children}</ThemeFileDropZone>
                </ThemeBuilderLayout.Form>
                <ThemePreviewProvider>
                    <Flex direction="column" gap="12">
                        <ThemePreviewControls segment={activeSegment} />
                        <ThemeBuilderLayout.Preview>
                            <ThemePreview segment={activeSegment} />
                        </ThemeBuilderLayout.Preview>
                    </Flex>
                </ThemePreviewProvider>
            </ThemeBuilderLayout>
        </ToastProvider>
    );
}
