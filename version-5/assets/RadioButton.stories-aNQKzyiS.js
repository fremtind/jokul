import{j as n,r as m}from"./iframe-DNdd3OEp.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-BxgVKF-V.js";import s from"./BaseRadioButton.stories-D8pHmfgI.js";import{F as p}from"./FieldGroup-DlVMtXGl.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-B1l7YOXE.js";import"./SupportLabel-37pr90s0.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-CFY3I4aT.js";import"./Icon-DNH75_ka.js";import"./types-IsTkoTmK.js";import"./WarningIcon-BEbi_1TI.js";import"./BaseRadioButton-J6f00MQO.js";import"./Label-C416V3su.js";const E={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},F=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,F as __namedExportsOrder,E as default};
