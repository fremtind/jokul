import{j as n,r as m}from"./iframe-B3bU689S.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-Ddj2McPr.js";import s from"./BaseRadioButton.stories-BKxU1ieF.js";import{F as p}from"./FieldGroup-IwfzPXB3.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-CHlo3_9V.js";import"./SupportLabel-BG53QHz2.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-wDq7CJyg.js";import"./Icon-DLS6ytpr.js";import"./types-IsTkoTmK.js";import"./WarningIcon-CU9x1cqK.js";import"./BaseRadioButton-BFl_gnoQ.js";import"./Label-ZhMFzE6P.js";const E={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},F=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,F as __namedExportsOrder,E as default};
