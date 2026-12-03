import{j as e}from"./iframe-DeM0fcbN.js";import{S as m,a}from"./SegmentedControlButton-lJQbrKQr.js";/* empty css               *//* empty css               *//* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./FieldGroup-BIs41nTv.js";import"./useId-DqYmbf4D.js";import"./Label-BmzX9ov-.js";import"./SupportLabel-ac4bAHZ2.js";import"./SuccessIcon-CDO-8qbZ.js";import"./Icon-CKD5f5VX.js";import"./types-IsTkoTmK.js";import"./WarningIcon-IBW7HTDV.js";import"./Text-lXtvrFNR.js";import"./RadioButton-C9IE6hBz.js";import"./BaseRadioButton-C9lJjDf2.js";const A={title:"Komponenter/SegmentedControl/SegmentedControlButton",component:m,args:{separated:!0,value:"Auto",children:"Auto"},decorators:[t=>e.jsx(a,{legend:"Temavelger",children:e.jsx(t,{})})]},s=["Light","Dark"],o={name:"Segmented Control Button"},r={render:t=>e.jsxs(e.Fragment,{children:[e.jsx(m,{...t,name:"temavalg",children:t.value}),s.map(n=>e.jsx(m,{value:n,name:"temavalg",children:n},n))]})},E=["SegmentedControlStory","Temavelger"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};export{o as SegmentedControlStory,r as Temavelger,E as __namedExportsOrder,A as default};
