import{j as n,r as m}from"./iframe-0Dt131t_.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-CHliGeS8.js";import s from"./BaseRadioButton.stories-BBHbHtfD.js";import{F as p}from"./FieldGroup-nrIXldd1.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-B2sXFe8C.js";import"./SupportLabel-BaAMOVgh.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-irljZOEF.js";import"./Icon-CQVyI2q_.js";import"./types-BlFGa32c.js";import"./WarningIcon-DGdNHZ_m.js";import"./BaseRadioButton-DLbUki8Z.js";import"./Label-B-757Thd.js";const E={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},F=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,F as __namedExportsOrder,E as default};
