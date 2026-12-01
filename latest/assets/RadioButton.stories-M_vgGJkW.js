import{j as n,r as m}from"./iframe-BBcpn0MB.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-Bv9wTzqC.js";import s from"./BaseRadioButton.stories-CNRChzKu.js";import{F as p}from"./FieldGroup-Cwt9QGag.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-DViHM4Wm.js";import"./SupportLabel-DEm67QfB.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-ICXU-YfQ.js";import"./Icon-Q_iKe101.js";import"./types-BlFGa32c.js";import"./WarningIcon-CwAQhUj5.js";import"./BaseRadioButton-CnAtuglC.js";import"./Label-DTlc5Xy6.js";const E={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},F=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,F as __namedExportsOrder,E as default};
