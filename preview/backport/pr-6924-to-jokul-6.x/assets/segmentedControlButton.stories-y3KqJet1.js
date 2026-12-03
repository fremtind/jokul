import{j as e}from"./iframe-XdmeVz-M.js";import{S as m,a}from"./SegmentedControlButton-CGxbBmzb.js";/* empty css               *//* empty css               *//* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./FieldGroup-Biodt6Ij.js";import"./useId-Cq78WcAc.js";import"./Label-jGjuWWlL.js";import"./SupportLabel-Ck7nTIbQ.js";import"./SuccessIcon-YLDc8vL2.js";import"./Icon-D2Uciipr.js";import"./types-BlFGa32c.js";import"./WarningIcon-BJdcXWPa.js";import"./Text-Cik6IBkn.js";import"./RadioButton-Bq2aFdnq.js";import"./BaseRadioButton-BKixWQUt.js";const A={title:"Komponenter/SegmentedControl/SegmentedControlButton",component:m,args:{separated:!0,value:"Auto",children:"Auto"},decorators:[t=>e.jsx(a,{legend:"Temavelger",children:e.jsx(t,{})})]},s=["Light","Dark"],o={name:"Segmented Control Button"},r={render:t=>e.jsxs(e.Fragment,{children:[e.jsx(m,{...t,name:"temavalg",children:t.value}),s.map(n=>e.jsx(m,{value:n,name:"temavalg",children:n},n))]})},E=["SegmentedControlStory","Temavelger"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
