import{j as m,r as s}from"./iframe-BryjuIqZ.js";import{c}from"./contactChoices-BqDGeJnV.js";import{C as t}from"./Checkbox-C2ciiC4q.js";import{F as n}from"./FieldGroup-VGTay2Sz.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./useId-C44XbvUa.js";import"./types-BlFGa32c.js";import"./Label-vANNNdXm.js";import"./SupportLabel-CeTUFhQL.js";import"./SuccessIcon-Hzwb32-H.js";import"./Icon-BXAVC_2e.js";import"./WarningIcon-BqFnTdr4.js";import"./Text-CldbQiLt.js";const G={title:"Komponenter/Checkbox",component:t,args:{value:"kjekk",name:"checkbox",children:"Kjekk boks",indeterminate:!1}},e={name:"Checkbox"},o={render:a=>m.jsx(n,{legend:"Kontaktmetoder",children:c.map(r=>s.createElement(t,{...e.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},S=["CheckboxStory","CheckboxGroup"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Checkbox"
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <Checkbox {...CheckboxStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </Checkbox>)}
        </FieldGroup>
}`,...o.parameters?.docs?.source}}};export{o as CheckboxGroup,e as CheckboxStory,S as __namedExportsOrder,G as default};
