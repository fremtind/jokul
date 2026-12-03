import{j as d,r as i}from"./iframe-C-jAI3e-.js";import{c as m}from"./contactChoices-BqDGeJnV.js";import{R as s}from"./RadioButton-Pjx4B1yY.js";import p from"./BaseRadioButton.stories-Hj-6k9jD.js";import{F as c}from"./FieldGroup-DrRYLdTS.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-UkAFXV2C.js";import"./SupportLabel-6n2ua4lw.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-BnOSjvRG.js";import"./Icon-C_ArpixZ.js";import"./types-BlFGa32c.js";import"./WarningIcon-BXBOhI5g.js";import"./Text-VGQjlS5I.js";import"./BaseRadioButton-CPpqtgQw.js";import"./Label-B3TB8IS5.js";const E={title:"Komponenter/Radio Button",component:s,args:{...p.args,children:"Radio button",value:"radio-button"}},e={name:"Radio Button"},r={args:{disabled:!0}},o={name:"Disabled og valgt",args:{disabled:!0,defaultChecked:!0}},t={render:n=>d.jsx(c,{legend:"Kontaktmetoder",children:m.map(a=>i.createElement(s,{...e.args,...n,key:a,value:a,name:"kontaktmetode"},a))})},F=["RadioButtonStory","Disabled","DisabledValgt","RadioButtonGroup"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
