import{j as n,r as m}from"./iframe-ChZ4Yer7.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-rXOJQSFC.js";import s from"./BaseRadioButton.stories-Dsx_h609.js";import{F as p}from"./FieldGroup-6FQew4JJ.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-x57eGipn.js";import"./SupportLabel-DNZmyuH1.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-Dzh6zLXR.js";import"./Icon-CtDIFGeg.js";import"./types-IsTkoTmK.js";import"./WarningIcon-DaTwx9qP.js";import"./Text-BSA4I8ga.js";import"./BaseRadioButton-BeErDxuu.js";import"./Label-DD3UioYk.js";const F={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},j=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,j as __namedExportsOrder,F as default};
