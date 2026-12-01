import{j as e}from"./iframe-CNKjSvK-.js";import{a as m,S as a}from"./SegmentedControlButton-B46eKkqD.js";/* empty css               *//* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./FieldGroup-aHbM0fbr.js";import"./useId-BFJ4x06u.js";import"./Label-DK1kn6ag.js";import"./SupportLabel-D8Qtr_Gl.js";import"./SuccessIcon-BsQwQ-8-.js";import"./Icon-CJw9RZXC.js";import"./types-BlFGa32c.js";import"./WarningIcon-BL2Sc7gb.js";import"./Text-D5GaB0Qh.js";import"./RadioButton-C2vsznPs.js";import"./BaseRadioButton-DLAgNDCb.js";const k={title:"Komponenter/SegmentedControl/SegmentedControlButton",component:m,args:{separated:!0,value:"Auto",children:"Auto"},decorators:[t=>e.jsx(a,{legend:"Temavelger",children:e.jsx(t,{})})]},s=["Light","Dark"],o={name:"Segmented Control Button"},r={render:t=>e.jsxs(e.Fragment,{children:[e.jsx(m,{...t,name:"temavalg",children:t.value}),s.map(n=>e.jsx(m,{value:n,name:"temavalg",children:n},n))]})},A=["SegmentedControlStory","Temavelger"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
