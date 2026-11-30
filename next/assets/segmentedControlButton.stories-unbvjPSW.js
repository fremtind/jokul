import{j as e}from"./iframe-BA5T4ttb.js";import{a as m,S as a}from"./SegmentedControlButton-CgJWWhuC.js";/* empty css               *//* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./FieldGroup-BbuHSsrm.js";import"./useId-DMlrsEWI.js";import"./Label-BTnqGsSi.js";import"./SupportLabel-D10Hevok.js";import"./SuccessIcon-DFHXp2Hx.js";import"./Icon-DAY9lO-E.js";import"./types-BlFGa32c.js";import"./WarningIcon-BtBmU75l.js";import"./Text-D_1aaO9Q.js";import"./RadioButton-Cxl1TPl1.js";import"./BaseRadioButton-BWPXaMw4.js";const k={title:"Komponenter/SegmentedControl/SegmentedControlButton",component:m,args:{separated:!0,value:"Auto",children:"Auto"},decorators:[t=>e.jsx(a,{legend:"Temavelger",children:e.jsx(t,{})})]},s=["Light","Dark"],o={name:"Segmented Control Button"},r={render:t=>e.jsxs(e.Fragment,{children:[e.jsx(m,{...t,name:"temavalg",children:t.value}),s.map(n=>e.jsx(m,{value:n,name:"temavalg",children:n},n))]})},A=["SegmentedControlStory","Temavelger"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Segmented Control Button"
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => <>
            <SegmentedControlButton {...args} name="temavalg">
                {args.value}
            </SegmentedControlButton>
            {themeChoices.map(choice => <SegmentedControlButton value={choice} key={choice} name="temavalg">
                    {choice}
                </SegmentedControlButton>)}
        </>
}`,...r.parameters?.docs?.source}}};export{o as SegmentedControlStory,r as Temavelger,A as __namedExportsOrder,k as default};
