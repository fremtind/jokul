import{j as n,r as m}from"./iframe-CuoNCYUV.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-BpK7mSSe.js";import s from"./BaseRadioButton.stories-Bi1q7guf.js";import{F as p}from"./FieldGroup-BIxcIVSF.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-CeUelx-e.js";import"./SupportLabel-iWvEE57L.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-Ce0_NID3.js";import"./Icon-CFMdOGcE.js";import"./types-IsTkoTmK.js";import"./WarningIcon-rN1SNov7.js";import"./Text-BJo3S-pF.js";import"./BaseRadioButton-CJk5-_uC.js";import"./Label-DhavlO07.js";const F={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},j=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,j as __namedExportsOrder,F as default};
