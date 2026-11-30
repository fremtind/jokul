import{j as n,r as m}from"./iframe-pwjCLQBd.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-F7uej0Mm.js";import s from"./BaseRadioButton.stories-BSmNAnp3.js";import{F as p}from"./FieldGroup-BaToClIc.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-DqloiqRV.js";import"./SupportLabel-BfUaFBCD.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-xlp-qwgq.js";import"./Icon-CELtle2Q.js";import"./types-BlFGa32c.js";import"./WarningIcon-B_WYYfx9.js";import"./Text-BIqk_z_4.js";import"./BaseRadioButton-z-Fw8xVm.js";import"./Label-DjgALFpl.js";const F={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},j=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,j as __namedExportsOrder,F as default};
