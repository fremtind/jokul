import{j as n,r as m}from"./iframe-D2XXp7pJ.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-BFoaa_0y.js";import s from"./BaseRadioButton.stories-D_S5oUOx.js";import{F as p}from"./FieldGroup-zn-gcO_9.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-Dl0FmmoJ.js";import"./SupportLabel-ePWssF4F.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-BZ9hyxjx.js";import"./Icon-CpI9VHtJ.js";import"./types-IsTkoTmK.js";import"./WarningIcon-CMfCkJpM.js";import"./Text-Qa13BHnO.js";import"./BaseRadioButton-Dox07NDx.js";import"./Label-C3_QMBLW.js";const F={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},j=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,j as __namedExportsOrder,F as default};
