import clsx from "clsx";
import React, { type AnchorHTMLAttributes } from "react";
import { COMPONENT_NAMES } from "../metadata.js";
import {
    getDefaultTrackingLabel,
    getExtraTrackingAttributes,
} from "../types.js";
import type { BreadcrumbItemProps } from "./types.js";

export const BreadcrumbItem = ({
    className,
    children,
    isLastElement,
    trackingProps,
    ...rest
}: BreadcrumbItemProps): JSX.Element => {
    return (
        <li className={clsx("jkl-breadcrumb__item", className)} {...rest}>
            {React.Children.map(children, (child) => {
                if (
                    React.isValidElement<
                        AnchorHTMLAttributes<HTMLAnchorElement>
                    >(child)
                ) {
                    const trackingLabel = getDefaultTrackingLabel(
                        child.props.children,
                    );

                    return React.cloneElement<
                        AnchorHTMLAttributes<HTMLAnchorElement>
                    >(child, {
                        "aria-current": isLastElement ? "page" : undefined,
                        className: clsx("jkl-link", child.props.className),
                        ...{
                            "data-track-component-name":
                                COMPONENT_NAMES.Breadcrumb,
                            "data-track-id": trackingProps?.id ?? trackingLabel,
                            "data-track-label": trackingLabel,
                            "data-track-is-last-element": isLastElement,
                            ...getExtraTrackingAttributes(
                                trackingProps?.extra,
                                child.props,
                            ),
                        },
                    });
                }

                return child;
            })}
        </li>
    );
};
