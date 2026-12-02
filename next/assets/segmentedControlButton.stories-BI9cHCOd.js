import{j as e}from"./iframe-Ce49fT1R.js";import{a as m,S as a}from"./SegmentedControlButton-Da0aqa4j.js";/* empty css               *//* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./FieldGroup-BK0fHh-w.js";import"./useId-C1pg3X6N.js";import"./Label-BKpmt_sB.js";import"./SupportLabel-Dl0l5Lsw.js";import"./SuccessIcon-BRT1I1V-.js";import"./Icon-DkWmDNTc.js";import"./types-BlFGa32c.js";import"./WarningIcon-CaN_n5hs.js";import"./Text-1bY9ALz_.js";import"./RadioButton-CvbyfPmx.js";import"./BaseRadioButton-CQvsoAoK.js";const k={title:"Komponenter/SegmentedControl/SegmentedControlButton",component:m,args:{separated:!0,value:"Auto",children:"Auto"},decorators:[t=>e.jsx(a,{legend:"Temavelger",children:e.jsx(t,{})})]},s=["Light","Dark"],o={name:"Segmented Control Button"},r={render:t=>e.jsxs(e.Fragment,{children:[e.jsx(m,{...t,name:"temavalg",children:t.value}),s.map(n=>e.jsx(m,{value:n,name:"temavalg",children:n},n))]})},A=["SegmentedControlStory","Temavelger"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
