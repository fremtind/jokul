import{j as d,r as i}from"./iframe-3xsCMuyW.js";import{c as m}from"./contactChoices-BqDGeJnV.js";import{R as s}from"./RadioButton-C0neeG_X.js";import p from"./BaseRadioButton.stories-D7fOnXkt.js";import{F as c}from"./FieldGroup-DH-7rmur.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-C03dqTvd.js";import"./SupportLabel-DSLHNpx8.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-_-ZikuWk.js";import"./Icon-ribshx-Y.js";import"./types-BeH_R2e_.js";import"./WarningIcon-C2D2MWKV.js";import"./Text-BpDpHmbo.js";import"./BaseRadioButton-CWQ1WRdV.js";import"./Label-3NjXecGE.js";const E={title:"Komponenter/Radio Button",component:s,args:{...p.args,children:"Radio button",value:"radio-button"}},e={name:"Radio Button"},r={args:{disabled:!0}},o={name:"Disabled og valgt",args:{disabled:!0,defaultChecked:!0}},t={render:n=>d.jsx(c,{legend:"Kontaktmetoder",children:m.map(a=>i.createElement(s,{...e.args,...n,key:a,value:a,name:"kontaktmetode"},a))})},F=["RadioButtonStory","Disabled","DisabledValgt","RadioButtonGroup"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
