import{j as e}from"./iframe-lt9JbhiA.js";import{S as m,a}from"./SegmentedControlButton-BsIxMZ8B.js";/* empty css               *//* empty css               *//* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./FieldGroup-DAZkwGM0.js";import"./useId-B4oa2NVN.js";import"./Label-6OxmZLXT.js";import"./SupportLabel-D7eMOZO5.js";import"./SuccessIcon-Ba-57kCC.js";import"./Icon-f_BmYGBY.js";import"./types-IsTkoTmK.js";import"./WarningIcon-BNlSyI_9.js";import"./Text-BPSPKRzm.js";import"./RadioButton-DiTCeJlx.js";import"./BaseRadioButton-CdRsyWB6.js";const A={title:"Komponenter/SegmentedControl/SegmentedControlButton",component:m,args:{separated:!0,value:"Auto",children:"Auto"},decorators:[t=>e.jsx(a,{legend:"Temavelger",children:e.jsx(t,{})})]},s=["Light","Dark"],o={name:"Segmented Control Button"},r={render:t=>e.jsxs(e.Fragment,{children:[e.jsx(m,{...t,name:"temavalg",children:t.value}),s.map(n=>e.jsx(m,{value:n,name:"temavalg",children:n},n))]})},E=["SegmentedControlStory","Temavelger"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
