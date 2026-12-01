import{j as n,r as m}from"./iframe-BL5TVE5p.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-Cs2eX25t.js";import s from"./BaseRadioButton.stories-DHRY9IbF.js";import{F as p}from"./FieldGroup-CFRaaIu2.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-BAZVZqgY.js";import"./SupportLabel-hxdaTDct.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-BVTD4tgH.js";import"./Icon-BbJ72jmX.js";import"./types-IsTkoTmK.js";import"./WarningIcon-B8G_AUpG.js";import"./BaseRadioButton-KZ5f3dU7.js";import"./Label-BivVhrVg.js";const E={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},F=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,F as __namedExportsOrder,E as default};
