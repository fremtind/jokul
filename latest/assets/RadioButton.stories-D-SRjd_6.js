import{j as d,r as i}from"./iframe-x1bIHq_Y.js";import{c as m}from"./contactChoices-BqDGeJnV.js";import{R as s}from"./RadioButton-4P9CIz_m.js";import p from"./BaseRadioButton.stories-DlXmBFlH.js";import{F as c}from"./FieldGroup-BFeUE4II.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-CltIFTRc.js";import"./SupportLabel-DS-iYDII.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-BqOGcW19.js";import"./Icon-4n_1OHod.js";import"./types-BeH_R2e_.js";import"./WarningIcon-PiKYoQc1.js";import"./Text-BKx9kHo8.js";import"./BaseRadioButton-DomRJyww.js";import"./Label-CfIkCZMU.js";const E={title:"Komponenter/Radio Button",component:s,args:{...p.args,children:"Radio button",value:"radio-button"}},e={name:"Radio Button"},r={args:{disabled:!0}},o={name:"Disabled og valgt",args:{disabled:!0,defaultChecked:!0}},t={render:n=>d.jsx(c,{legend:"Kontaktmetoder",children:m.map(a=>i.createElement(s,{...e.args,...n,key:a,value:a,name:"kontaktmetode"},a))})},F=["RadioButtonStory","Disabled","DisabledValgt","RadioButtonGroup"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Disabled og valgt",
  args: {
    disabled: true,
    defaultChecked: true
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{r as Disabled,o as DisabledValgt,t as RadioButtonGroup,e as RadioButtonStory,F as __namedExportsOrder,E as default};
