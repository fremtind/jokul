import{j as d,r as i}from"./iframe-BQTPJMBF.js";import{c as m}from"./contactChoices-BqDGeJnV.js";import{R as s}from"./RadioButton-B1B0_Avr.js";import p from"./BaseRadioButton.stories-D-JBY6Qd.js";import{F as c}from"./FieldGroup-BiV5BgN3.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-DKGmFpLO.js";import"./SupportLabel-CQL4KZ5w.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-DOKNYlSo.js";import"./Icon-VqzHpdBX.js";import"./types-BeH_R2e_.js";import"./WarningIcon-mpl-mJF2.js";import"./Text-XqJPLgiq.js";import"./BaseRadioButton-BywV8uz0.js";import"./Label-oJBNrgmF.js";const E={title:"Komponenter/Radio Button",component:s,args:{...p.args,children:"Radio button",value:"radio-button"}},e={name:"Radio Button"},r={args:{disabled:!0}},o={name:"Disabled og valgt",args:{disabled:!0,defaultChecked:!0}},t={render:n=>d.jsx(c,{legend:"Kontaktmetoder",children:m.map(a=>i.createElement(s,{...e.args,...n,key:a,value:a,name:"kontaktmetode"},a))})},F=["RadioButtonStory","Disabled","DisabledValgt","RadioButtonGroup"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
