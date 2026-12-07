import clsx from "clsx";
import React, { forwardRef } from "react";
import { CheckIcon } from "../icon/icons/CheckIcon.js";
import { CloseIcon } from "../icon/icons/CloseIcon.js";
import { COMPONENT_NAMES } from "../metadata.js";
import {
    getDefaultTrackingLabel,
    getExtraTrackingAttributes,
} from "../types.js";
import type { ChipProps } from "./types.js";

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
    { className, variant, onClick, children, selected, trackingProps, ...rest },
    ref,
) {
    return (
        <button
            type="button"
            ref={ref}
            className={clsx("jkl-chip", `jkl-chip--${variant}`, className)}
            onClick={onClick}
            aria-pressed={selected}
            {...rest}
            data-track-component-name={COMPONENT_NAMES.Chip}
            data-track-id={
                trackingProps?.id ?? getDefaultTrackingLabel(children)
            }
            data-track-label={getDefaultTrackingLabel(children)}
            data-track-variant={variant}
            {...getExtraTrackingAttributes(trackingProps?.extra, rest)}
        >
            {children}
            {variant === "filter" && selected && (
                <CheckIcon
                    className="jkl-chip__icon"
                    variant="small"
                    data-testid="jkl-check-icon"
                />
            )}
            {variant === "input" && (
                <CloseIcon
                    className="jkl-chip__icon"
                    variant="small"
                    data-testid="jkl-close-icon"
                />
            )}
        </button>
    );
});
