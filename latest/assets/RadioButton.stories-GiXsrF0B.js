import{j as n,r as m}from"./iframe-BryjuIqZ.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-B0X-fwaP.js";import s from"./BaseRadioButton.stories-m-N5AmkD.js";import{F as p}from"./FieldGroup-VGTay2Sz.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-C44XbvUa.js";import"./SupportLabel-CeTUFhQL.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-Hzwb32-H.js";import"./Icon-BXAVC_2e.js";import"./types-BlFGa32c.js";import"./WarningIcon-BqFnTdr4.js";import"./Text-CldbQiLt.js";import"./BaseRadioButton-CSIWSeVz.js";import"./Label-vANNNdXm.js";const F={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},j=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,j as __namedExportsOrder,F as default};
