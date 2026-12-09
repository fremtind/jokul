import React, { type FC } from "react";
import type {
    ExampleComponentProps,
    ExampleKnobsProps,
} from "utils/dev-example/index.js";
import { Logo } from "../Logo.js";

export const logoExampleKnobs: ExampleKnobsProps = {
    boolProps: ["Kun symbol"],
};

export const LogoExample: FC<ExampleComponentProps> = ({ boolValues }) => (
    <Logo className="logo-example" isSymbol={boolValues?.["Kun symbol"]} />
);
