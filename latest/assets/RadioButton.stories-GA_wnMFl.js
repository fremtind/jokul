import{j as n,r as m}from"./iframe-BycA62jZ.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-D6bgeYwf.js";import s from"./BaseRadioButton.stories-PUJV4yvU.js";import{F as p}from"./FieldGroup-DB0W-s1h.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-C-Ix0b3a.js";import"./SupportLabel-BflLq1kW.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-D2x1CmNX.js";import"./Icon-BdGHbf-T.js";import"./types-BlFGa32c.js";import"./WarningIcon-CsLSGo7b.js";import"./Text-rDRVm7d-.js";import"./BaseRadioButton-xlMWEiew.js";import"./Label-mHBSG8-o.js";const F={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},j=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,j as __namedExportsOrder,F as default};
