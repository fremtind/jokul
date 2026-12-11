"use client";

import { Button } from "@fremtind/jokul/button";
import { Flex } from "@fremtind/jokul/flex";
import { Select } from "@fremtind/jokul/select";
import { TextInput } from "@fremtind/jokul/text-input";
import { Title } from "@fremtind/jokul/typography";
import Link from "next/link";
import { useThemeDraft } from "../_context/ThemeDraftContext";
import {
    DISPLAY_FONT_SELECT_OPTIONS,
    REGULAR_FONT_SELECT_OPTIONS,
    getFontOptionIdByLabel,
} from "../_shared/fontOptions";
import { StepCard } from "./StepCard";

export function IdentityStep() {
    const { draft, dispatch } = useThemeDraft();

    return (
        <StepCard>
            <Title as="h3" size="m">
                Lag tema
            </Title>
            <Flex direction="column" gap="24">
                <TextInput
                    label="Navngi tema"
                    description="Brukes til å navngi fila di"
                    name="themeName"
                    data-theme-history
                    width="100%"
                    value={draft.name}
                    onChange={(event) =>
                        dispatch({
                            type: "SET_THEME_NAME",
                            themeName: event.target.value,
                        })
                    }
                    onBlur={() =>
                        dispatch({ type: "END_EDIT", field: "themeName" })
                    }
                />
                <Select
                    name="regularFont"
                    label="Velg font"
                    items={REGULAR_FONT_SELECT_OPTIONS}
                    width="100%"
                    value={
                        draft.fonts?.regular.label ||
                        REGULAR_FONT_SELECT_OPTIONS[0].value
                    }
                    onChange={(event) => {
                        const font = getFontOptionIdByLabel(event.target.value);
                        if (font) {
                            dispatch({ type: "SET_REGULAR_FONT", font });
                        }
                    }}
                />
                <Select
                    name="displayFont"
                    label="Velg display font"
                    description="Brukes til store overskrifter"
                    items={DISPLAY_FONT_SELECT_OPTIONS}
                    width="100%"
                    value={
                        draft.fonts?.display?.label ||
                        REGULAR_FONT_SELECT_OPTIONS[0].value
                    }
                    onChange={(event) => {
                        const font = getFontOptionIdByLabel(event.target.value);
                        if (font) {
                            dispatch({ type: "SET_DISPLAY_FONT", font });
                        }
                    }}
                />
            </Flex>
            <Button as={Link} href="/temabygger/grunnfarge" variant="primary">
                Sett i gang!
            </Button>
        </StepCard>
    );
}
