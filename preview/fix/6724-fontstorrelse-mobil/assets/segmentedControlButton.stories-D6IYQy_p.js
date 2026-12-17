import{j as e}from"./iframe-B0q4f_IS.js";import{a as m,S as a}from"./SegmentedControlButton-BKpy10Ne.js";/* empty css               *//* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./FieldGroup-cu4UZ_yH.js";import"./useId-Dyc30O0M.js";import"./Label-CGx7h3ZO.js";import"./SupportLabel-peO6c180.js";import"./SuccessIcon-k6GdC_bg.js";import"./Icon-Dp4HLVeo.js";import"./types-BeH_R2e_.js";import"./WarningIcon-DeTCQHP8.js";import"./Text-B0VoRMDy.js";import"./RadioButton-DxpDrtz1.js";import"./BaseRadioButton-B3DGDFsO.js";const k={title:"Komponenter/SegmentedControl/SegmentedControlButton",component:m,args:{separated:!0,value:"Auto",children:"Auto"},decorators:[t=>e.jsx(a,{legend:"Temavelger",children:e.jsx(t,{})})]},s=["Light","Dark"],o={name:"Segmented Control Button"},r={render:t=>e.jsxs(e.Fragment,{children:[e.jsx(m,{...t,name:"temavalg",children:t.value}),s.map(n=>e.jsx(m,{value:n,name:"temavalg",children:n},n))]})},A=["SegmentedControlStory","Temavelger"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
