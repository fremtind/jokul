import{j as n,r as m}from"./iframe-xaFOa6c4.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-CZfiOnWF.js";import s from"./BaseRadioButton.stories-B0aJKeKh.js";import{F as p}from"./FieldGroup-5LVMcXvh.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-Dpc3HhmF.js";import"./SupportLabel-iIKP2nfe.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-CZnAQlxs.js";import"./Icon-isztthpI.js";import"./types-IsTkoTmK.js";import"./WarningIcon-DyGBLnK3.js";import"./BaseRadioButton-DMVrc12v.js";import"./Label-DjtcXzDm.js";const E={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},F=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,F as __namedExportsOrder,E as default};
