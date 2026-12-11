import React from "react";
import { DevExample } from "utils/dev-example/DevExample.js";
import { LogoExample, logoExampleKnobs } from "./LogoExample.js";

import "./styles.scss";

export default function Example() {
    return <DevExample component={LogoExample} knobs={logoExampleKnobs} />;
}
