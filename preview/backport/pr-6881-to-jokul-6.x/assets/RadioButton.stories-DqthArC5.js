import{j as n,r as m}from"./iframe-BQ6KDNRJ.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-Gox_8iYQ.js";import s from"./BaseRadioButton.stories-CYVu-utL.js";import{F as p}from"./FieldGroup-DqettQW5.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-Dmk8dbE6.js";import"./SupportLabel-CiUq959W.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-DZR0w9v3.js";import"./Icon-C35bEpoF.js";import"./types-BlFGa32c.js";import"./WarningIcon-C8y8KH00.js";import"./BaseRadioButton-RrKdmqbJ.js";import"./Label-BaUNQJGM.js";const E={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},F=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,F as __namedExportsOrder,E as default};
