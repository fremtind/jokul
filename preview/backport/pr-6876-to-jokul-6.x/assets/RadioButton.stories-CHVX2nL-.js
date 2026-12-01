import{j as n,r as m}from"./iframe-CQ8mNZdj.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-CX7Ax9it.js";import s from"./BaseRadioButton.stories-BSHvZGKh.js";import{F as p}from"./FieldGroup-CM-6pqxd.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-kSJpNhuj.js";import"./SupportLabel-C4C98CLC.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-BhuxBAxh.js";import"./Icon-PVAZUlce.js";import"./types-BlFGa32c.js";import"./WarningIcon-D7EFw5GT.js";import"./BaseRadioButton-Dr8UzJtB.js";import"./Label-BqAtGwqV.js";const E={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},F=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,F as __namedExportsOrder,E as default};
