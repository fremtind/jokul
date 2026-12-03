import{j as e}from"./iframe-CWjuvYu_.js";import{S as m,a}from"./SegmentedControlButton-B24wcjfA.js";/* empty css               *//* empty css               *//* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./FieldGroup-DYrSXCe6.js";import"./useId-BKKmTIfX.js";import"./Label-1FokIROJ.js";import"./SupportLabel-CwK__MqM.js";import"./SuccessIcon-CCGk3jo_.js";import"./Icon-QuiweyOB.js";import"./types-IsTkoTmK.js";import"./WarningIcon-BEwsA9G-.js";import"./Text-C0alwyzN.js";import"./RadioButton-BE9ZZN6L.js";import"./BaseRadioButton-Dn__Vas2.js";const A={title:"Komponenter/SegmentedControl/SegmentedControlButton",component:m,args:{separated:!0,value:"Auto",children:"Auto"},decorators:[t=>e.jsx(a,{legend:"Temavelger",children:e.jsx(t,{})})]},s=["Light","Dark"],o={name:"Segmented Control Button"},r={render:t=>e.jsxs(e.Fragment,{children:[e.jsx(m,{...t,name:"temavalg",children:t.value}),s.map(n=>e.jsx(m,{value:n,name:"temavalg",children:n},n))]})},E=["SegmentedControlStory","Temavelger"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
