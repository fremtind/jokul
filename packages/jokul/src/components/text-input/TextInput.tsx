import clsx from "clsx";
import React, { forwardRef } from "react";
import { InputGroup } from "../input-group/InputGroup.js";
import { COMPONENT_NAMES } from "../metadata.js";
import {
    getDefaultTrackingLabel,
    getExtraTrackingAttributes,
} from "../types.js";
import { BaseTextInput } from "./BaseTextInput.js";
import type { TextInputProps } from "./types.js";

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
    (props, ref) => {
        const {
            "data-size": dataSize,
            label,
            className,
            errorLabel,
            helpLabel,
            inline,
            inputClassName,
            labelProps,
            supportLabelProps,
            tooltip,
            description,
            trackingProps,
            ...rest
        } = props;
        const inputGroupProps = {
            label,
            errorLabel,
            helpLabel,
            labelProps,
            inline,
            supportLabelProps,
            tooltip,
            description,
        };
        return (
            <InputGroup
                {...inputGroupProps}
                className={clsx(className, "jkl-text-input", {
                    "jkl-text-input--inline": inline,
                })}
                data-size={dataSize}
                data-testid="jkl-text-input"
            >
                <BaseTextInput
                    ref={ref}
                    {...rest}
                    className={inputClassName}
                    data-track-component-name={COMPONENT_NAMES.TextInput}
                    data-track-id={
                        trackingProps?.id ?? getDefaultTrackingLabel(label)
                    }
                    data-track-label={getDefaultTrackingLabel(label)}
                    data-track-input-type={rest.type}
                    data-track-max-length={rest.maxLength}
                    {...getExtraTrackingAttributes(trackingProps?.extra, rest)}
                />
            </InputGroup>
        );
    },
);

TextInput.displayName = "TextInput";
