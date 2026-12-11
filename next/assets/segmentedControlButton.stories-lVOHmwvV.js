import{j as e}from"./iframe-DG0w0f3G.js";import{a as m,S as a}from"./SegmentedControlButton-CykU9Cvf.js";/* empty css               *//* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./FieldGroup-DnPlzVvc.js";import"./useId-D41KFAro.js";import"./Label-DEzeDpvZ.js";import"./SupportLabel-D7nQsSIn.js";import"./SuccessIcon-DB2Fhxiz.js";import"./Icon-Cf_PFgko.js";import"./types-BeH_R2e_.js";import"./WarningIcon-CiQHQmoU.js";import"./Text-Cue4a1q4.js";import"./RadioButton-B8LNNC54.js";import"./BaseRadioButton-rB_ObB9z.js";const k={title:"Komponenter/SegmentedControl/SegmentedControlButton",component:m,args:{separated:!0,value:"Auto",children:"Auto"},decorators:[t=>e.jsx(a,{legend:"Temavelger",children:e.jsx(t,{})})]},s=["Light","Dark"],o={name:"Segmented Control Button"},r={render:t=>e.jsxs(e.Fragment,{children:[e.jsx(m,{...t,name:"temavalg",children:t.value}),s.map(n=>e.jsx(m,{value:n,name:"temavalg",children:n},n))]})},A=["SegmentedControlStory","Temavelger"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
