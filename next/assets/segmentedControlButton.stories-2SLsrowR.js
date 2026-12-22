import{j as e}from"./iframe-Ba3tnhS0.js";import{a as m,S as a}from"./SegmentedControlButton-a87I0cVj.js";/* empty css               *//* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./FieldGroup-2claGPt5.js";import"./useId-CMHrGC6c.js";import"./Label-Q_zeo2qY.js";import"./SupportLabel-BVqYuN9f.js";import"./SuccessIcon-Dnt44Su7.js";import"./Icon-DgQt7KxH.js";import"./types-BeH_R2e_.js";import"./WarningIcon-BjCVBBVB.js";import"./Text-B36fr0xl.js";import"./RadioButton-Cx8t-Icj.js";import"./BaseRadioButton-I1cByFyg.js";const k={title:"Komponenter/SegmentedControl/SegmentedControlButton",component:m,args:{separated:!0,value:"Auto",children:"Auto"},decorators:[t=>e.jsx(a,{legend:"Temavelger",children:e.jsx(t,{})})]},s=["Light","Dark"],o={name:"Segmented Control Button"},r={render:t=>e.jsxs(e.Fragment,{children:[e.jsx(m,{...t,name:"temavalg",children:t.value}),s.map(n=>e.jsx(m,{value:n,name:"temavalg",children:n},n))]})},A=["SegmentedControlStory","Temavelger"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
