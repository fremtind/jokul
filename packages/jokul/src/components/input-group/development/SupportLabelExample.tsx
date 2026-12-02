import React, { type FC } from "react";
import type { ExampleComponentProps } from "utils/dev-example/index.js";
import { Flex } from "../../flex/Flex.jsx";
import { SupportLabel } from "../SupportLabel.jsx";
import type { SupportLabelType } from "../types.js";

export const SupportLabelExample: FC<ExampleComponentProps> = () => {
    const variants: SupportLabelType[] = [
        "help",
        "error",
        "success",
        "warning",
    ];
    return (
        <Flex gap="12" wrap alignItems="center">
            {variants.map((variant) => (
                <SupportLabel
                    key={variant}
                    id={variant}
                    label={`SupportLabel ${variant}`}
                    labelType={variant}
                />
            ))}
        </Flex>
    );
};

export default SupportLabelExample;
