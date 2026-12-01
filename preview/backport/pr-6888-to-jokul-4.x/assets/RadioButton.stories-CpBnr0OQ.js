import{j as n,r as m}from"./iframe-BlL2_Ern.js";import{c as s}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-2rXbyHKH.js";import i from"./BaseRadioButton.stories-DXXVcsl6.js";/* empty css               */import{F as p}from"./FieldGroup-ZA81yEav.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-Bw2-dT_m.js";import"./SupportLabel-7OhkWS1_.js";import"./clsx-B-dksMZM.js";import"./WarningIcon-CpIQr9EM.js";import"./Icon-itnsH6oi.js";import"./BaseRadioButton-QNn-bfx1.js";import"./Label-BXMaUN8m.js";const E={title:"Komponenter/Radio Button",component:e,args:{...i.args,children:"Radio button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:s.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},F=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,F as __namedExportsOrder,E as default};
