import{j as e}from"./iframe-D9UbDG0W.js";import{a as m,S as a}from"./SegmentedControlButton-C_-FZ2n7.js";/* empty css               *//* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./FieldGroup-B4Mo1ONP.js";import"./useId-DjvmtwRx.js";import"./Label-Cv67ZOI_.js";import"./SupportLabel-DwxjPDRv.js";import"./SuccessIcon-pi_xD2S1.js";import"./Icon-C3ccrpfg.js";import"./types-BlFGa32c.js";import"./WarningIcon-B8TqwEx4.js";import"./Text-Dyogjc77.js";import"./RadioButton-CYDOF9nR.js";import"./BaseRadioButton-N07qOt_k.js";const k={title:"Komponenter/SegmentedControl/SegmentedControlButton",component:m,args:{separated:!0,value:"Auto",children:"Auto"},decorators:[t=>e.jsx(a,{legend:"Temavelger",children:e.jsx(t,{})})]},s=["Light","Dark"],o={name:"Segmented Control Button"},r={render:t=>e.jsxs(e.Fragment,{children:[e.jsx(m,{...t,name:"temavalg",children:t.value}),s.map(n=>e.jsx(m,{value:n,name:"temavalg",children:n},n))]})},A=["SegmentedControlStory","Temavelger"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
