import{j as d,r as i}from"./iframe-CT76EJm3.js";import{c as m}from"./contactChoices-BqDGeJnV.js";import{R as s}from"./RadioButton-By0lrVuz.js";import p from"./BaseRadioButton.stories-J7U24fhM.js";import{F as c}from"./FieldGroup-D6lLfWqv.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-C-Fne_bj.js";import"./SupportLabel-e7JSxan3.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-DLxubrAe.js";import"./Icon-IGRC_J76.js";import"./types-IsTkoTmK.js";import"./WarningIcon-BDjnGxAI.js";import"./Text-D1QOF8m5.js";import"./BaseRadioButton-DwoEiCui.js";import"./Label-DruhzI6N.js";const E={title:"Komponenter/Radio Button",component:s,args:{...p.args,children:"Radio button",value:"radio-button"}},e={name:"Radio Button"},r={args:{disabled:!0}},o={name:"Disabled og valgt",args:{disabled:!0,defaultChecked:!0}},t={render:n=>d.jsx(c,{legend:"Kontaktmetoder",children:m.map(a=>i.createElement(s,{...e.args,...n,key:a,value:a,name:"kontaktmetode"},a))})},F=["RadioButtonStory","Disabled","DisabledValgt","RadioButtonGroup"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
