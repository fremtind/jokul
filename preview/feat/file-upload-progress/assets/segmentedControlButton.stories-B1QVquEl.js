import{j as e}from"./iframe-fnZ50i1F.js";import{a as m,S as a}from"./SegmentedControlButton-BSOCTB_Z.js";/* empty css               *//* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./FieldGroup-Bzgp48M1.js";import"./useId-3rrkZSvo.js";import"./Label-DghAXzOC.js";import"./SupportLabel-gCTgbKAf.js";import"./SuccessIcon-D03NU5YH.js";import"./Icon-DvPNqlFL.js";import"./types-BlFGa32c.js";import"./WarningIcon-B-XAEbvw.js";import"./Text-fOM3V6NR.js";import"./RadioButton-D6bX6R4Q.js";import"./BaseRadioButton-B3e5C-ZY.js";const k={title:"Komponenter/SegmentedControl/SegmentedControlButton",component:m,args:{separated:!0,value:"Auto",children:"Auto"},decorators:[t=>e.jsx(a,{legend:"Temavelger",children:e.jsx(t,{})})]},s=["Light","Dark"],o={name:"Segmented Control Button"},r={render:t=>e.jsxs(e.Fragment,{children:[e.jsx(m,{...t,name:"temavalg",children:t.value}),s.map(n=>e.jsx(m,{value:n,name:"temavalg",children:n},n))]})},A=["SegmentedControlStory","Temavelger"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
