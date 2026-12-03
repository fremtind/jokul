import{j as e}from"./iframe-MBPk2Ong.js";import{S as m,a}from"./SegmentedControlButton-CyFSCI9Z.js";/* empty css               *//* empty css               *//* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./FieldGroup-C97payVn.js";import"./useId-DSQNG7XS.js";import"./Label-DaURVfU-.js";import"./SupportLabel-CEfx1WoZ.js";import"./SuccessIcon-D9aWft8h.js";import"./Icon-C97S0kSx.js";import"./types-BlFGa32c.js";import"./WarningIcon-BvWrDjKK.js";import"./Text-CAX-PPkw.js";import"./RadioButton-C99jb9xt.js";import"./BaseRadioButton-DrIjW-Uz.js";const A={title:"Komponenter/SegmentedControl/SegmentedControlButton",component:m,args:{separated:!0,value:"Auto",children:"Auto"},decorators:[t=>e.jsx(a,{legend:"Temavelger",children:e.jsx(t,{})})]},s=["Light","Dark"],o={name:"Segmented Control Button"},r={render:t=>e.jsxs(e.Fragment,{children:[e.jsx(m,{...t,name:"temavalg",children:t.value}),s.map(n=>e.jsx(m,{value:n,name:"temavalg",children:n},n))]})},E=["SegmentedControlStory","Temavelger"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
