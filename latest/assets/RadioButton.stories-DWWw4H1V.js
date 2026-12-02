import{j as n,r as m}from"./iframe-4P-qDriL.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-Dmz_u0LE.js";import s from"./BaseRadioButton.stories-CjxzxeIi.js";import{F as p}from"./FieldGroup-D16-7yX6.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-iy_x7gLb.js";import"./SupportLabel-S_MhSu28.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-nnEAwjVu.js";import"./Icon-fTgqOnvW.js";import"./types-BlFGa32c.js";import"./WarningIcon-CKSORCfm.js";import"./Text-B-qUkVBl.js";import"./BaseRadioButton-BEIuh0Yo.js";import"./Label-CkW7PVgF.js";const F={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},j=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,j as __namedExportsOrder,F as default};
