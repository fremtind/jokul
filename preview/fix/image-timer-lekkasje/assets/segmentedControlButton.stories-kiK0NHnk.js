import{j as e}from"./iframe-Clq4IoYG.js";import{a as m,S as a}from"./SegmentedControlButton-CYxfWcOG.js";/* empty css               *//* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./FieldGroup-CEF8UZQH.js";import"./useId-de9wSW5e.js";import"./Label-BKx4nAoJ.js";import"./SupportLabel-Ce5Gxw1n.js";import"./SuccessIcon-CVLsKt65.js";import"./Icon-B0Rjkb01.js";import"./types-BlFGa32c.js";import"./WarningIcon-u9hNb45i.js";import"./Text-DrCtEs0h.js";import"./RadioButton-BUnO1SIg.js";import"./BaseRadioButton-C1z_2qGn.js";const k={title:"Komponenter/SegmentedControl/SegmentedControlButton",component:m,args:{separated:!0,value:"Auto",children:"Auto"},decorators:[t=>e.jsx(a,{legend:"Temavelger",children:e.jsx(t,{})})]},s=["Light","Dark"],o={name:"Segmented Control Button"},r={render:t=>e.jsxs(e.Fragment,{children:[e.jsx(m,{...t,name:"temavalg",children:t.value}),s.map(n=>e.jsx(m,{value:n,name:"temavalg",children:n},n))]})},A=["SegmentedControlStory","Temavelger"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
