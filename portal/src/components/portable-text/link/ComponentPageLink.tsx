"use client";

import { OverviewThumbnail } from "@/components/overview/thumbnail";
import type { ComponentBySlugQueryResult } from "@/sanity/types";
import { Card } from "@fremtind/jokul/card";
import { Link } from "@fremtind/jokul/link";
import clsx from "clsx";
import type { PortableTextMarkComponentProps } from "next-sanity";
import NextLink from "next/link";
import { useId } from "react";

import overview from "../../overview/overview.module.scss";
import style from "./component-page-link.module.scss";
import { useInterestFallback } from "./useInterestFallback";

type LinkProps = PortableTextMarkComponentProps<{
    _type: "componentPageLink";
    component: NonNullable<ComponentBySlugQueryResult>;
}>;

export const ComponentPageLink = ({ value, children }: LinkProps) => {
    // useId kan inneholde tegn som ikke er gyldige i et CSS-ident (React 18
    // gir f.eks. «:R0:»), og navnet brukes som anker-navn
    const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
    const popoverId = `${id}-popover`;
    const anchorName = `--${id}-trigger`;
    const { triggerProps, popoverProps } = useInterestFallback(popoverId);

    if (!value?.component) return null;

    const slug = value.component.slug || "#";
    const { images, name, short_description } = value.component;

    return (
        <>
            <Link
                as={NextLink}
                href={slug}
                className={style.componentPageLinkTrigger}
                // @ts-ignore interestfor finnes ikke i React-typene ennå
                interestfor={popoverId}
                // @ts-ignore anchorName finnes ikke i React-typene ennå
                style={{ anchorName }}
                {...triggerProps}
            >
                {name || children}
            </Link>
            {/* Kortet rendres som phrasing content (span og picture) slik at
                det er gyldig inne i avsnittets p-element uten en portal */}
            <Card
                as="span"
                padding="m"
                className={clsx(overview.card, style.componentPageLinkPopover)}
                id={popoverId}
                // @ts-ignore
                popover="auto"
                // @ts-ignore
                style={{ positionAnchor: anchorName }}
                {...popoverProps}
            >
                <span className={overview.name}>{name}</span>
                {short_description && (
                    <span className={overview.description}>
                        {short_description}
                    </span>
                )}
                <OverviewThumbnail
                    darkImage={images.dark}
                    lightImage={images.light}
                />
            </Card>
        </>
    );
};
