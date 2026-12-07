import { clsx } from "clsx";
import React, { useId } from "react";
import type { PolymorphicRef } from "../../utilities/polymorphism/polymorphism.js";
import { COMPONENT_NAMES } from "../metadata.js";
import {
    getDefaultTrackingLabel,
    getExtraTrackingAttributes,
} from "../types.js";
import type { LinkProps } from "./types.js";

type LinkComponent = <ElementType extends React.ElementType = "a">(
    props: LinkProps<ElementType>,
) => React.ReactElement | null;

export const Link = React.forwardRef(function Link<
    ElementType extends React.ElementType = "a",
>(props: LinkProps<ElementType>, ref?: PolymorphicRef<ElementType>) {
    const {
        external = false,
        className = "",
        children,
        as = "a",
        trackingProps,
        ...rest
    } = props;
    const Component = as;

    const srId = useId();

    return (
        <Component
            ref={ref}
            className={clsx("jkl-link", className, {
                "jkl-link--external": external,
            })}
            aria-describedby={external ? srId : undefined}
            {...rest}
            data-track-component-name={COMPONENT_NAMES.Link}
            data-track-id={
                trackingProps?.id ?? getDefaultTrackingLabel(children)
            }
            data-track-label={getDefaultTrackingLabel(children)}
            data-track-external={external}
            {...getExtraTrackingAttributes(trackingProps?.extra, rest)}
        >
            <span className="jkl-link__content">{children}</span>
            {(external || rest.target === "_blank") && (
                <span hidden={true} id={srId}>
                    Ekstern lenke
                </span>
            )}
        </Component>
    );
}) as LinkComponent;
