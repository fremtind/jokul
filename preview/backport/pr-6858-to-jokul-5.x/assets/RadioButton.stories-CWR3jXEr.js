import{j as n,r as m}from"./iframe-CaNcmGP_.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-CCDh2qHT.js";import s from"./BaseRadioButton.stories-ZsNJ2JBL.js";import{F as p}from"./FieldGroup-DaTpLPjp.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-CxwfYnXv.js";import"./SupportLabel-C0HB51jZ.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-C0WzlfYD.js";import"./Icon-BNK40b-9.js";import"./types-IsTkoTmK.js";import"./WarningIcon-4FU78tWh.js";import"./Text-DtBSUT5o.js";import"./BaseRadioButton-D49eHpax.js";import"./Label-tMtqHl4O.js";const F={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},j=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,j as __namedExportsOrder,F as default};
