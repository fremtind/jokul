import{j as n,r as m}from"./iframe-CDFSF8tO.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-PRZKg9bT.js";import s from"./BaseRadioButton.stories-CBJHo_3W.js";import{F as p}from"./FieldGroup-CpFTwahu.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-D9C1TpEN.js";import"./SupportLabel-BzxlHw0b.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-BWdOI5OO.js";import"./Icon-DB06VpZO.js";import"./types-IsTkoTmK.js";import"./WarningIcon-CGpq7fi4.js";import"./Text-BkZv1McJ.js";import"./BaseRadioButton-DVk74UWv.js";import"./Label-Br6KS-m5.js";const F={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},j=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,j as __namedExportsOrder,F as default};
