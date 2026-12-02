import{j as e}from"./iframe-BBgzzYnx.js";import{a as m,S as a}from"./SegmentedControlButton-zqJNMIQb.js";/* empty css               *//* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./FieldGroup-CJmylc0b.js";import"./useId-D2qQTbuV.js";import"./Label-B6Yj3d7N.js";import"./SupportLabel-cmQ9hPWv.js";import"./SuccessIcon-Bh9DGwS0.js";import"./Icon-D6KSD6Kq.js";import"./types-BlFGa32c.js";import"./WarningIcon-BQWOCt4d.js";import"./Text-Bq9WZK3A.js";import"./RadioButton-DOOXIxb3.js";import"./BaseRadioButton-B2BQ1BEx.js";const k={title:"Komponenter/SegmentedControl/SegmentedControlButton",component:m,args:{separated:!0,value:"Auto",children:"Auto"},decorators:[t=>e.jsx(a,{legend:"Temavelger",children:e.jsx(t,{})})]},s=["Light","Dark"],o={name:"Segmented Control Button"},r={render:t=>e.jsxs(e.Fragment,{children:[e.jsx(m,{...t,name:"temavalg",children:t.value}),s.map(n=>e.jsx(m,{value:n,name:"temavalg",children:n},n))]})},A=["SegmentedControlStory","Temavelger"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
