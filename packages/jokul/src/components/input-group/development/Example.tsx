import React from "react";
import { DevExample } from "utils/dev-example/DevExample.js";
import InputGroupExample, {
    inputGroupExampleKnobs,
} from "./InputGroupExample.js";
import SupportLabelExample from "./SupportLabelExample.jsx";

export default function Example() {
    return (
        <>
            <DevExample
                component={InputGroupExample}
                knobs={inputGroupExampleKnobs}
            />
            <DevExample component={SupportLabelExample} />
        </>
    );
}
