import type { CSSProperties } from "react";

export interface LogoProps {
    className?: string;
    id?: string;
    style?: CSSProperties;
    /** Vis logosymbol i stedet for logo */
    isSymbol?: boolean;
}
