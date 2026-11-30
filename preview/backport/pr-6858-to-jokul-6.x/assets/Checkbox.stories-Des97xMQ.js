import{j as m,r as s}from"./iframe-pwjCLQBd.js";import{c}from"./contactChoices-BqDGeJnV.js";import{C as t}from"./Checkbox-BsMBDiYG.js";import{F as n}from"./FieldGroup-BaToClIc.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./useId-DqloiqRV.js";import"./types-BlFGa32c.js";import"./Label-DjgALFpl.js";import"./SupportLabel-BfUaFBCD.js";import"./SuccessIcon-xlp-qwgq.js";import"./Icon-CELtle2Q.js";import"./WarningIcon-B_WYYfx9.js";import"./Text-BIqk_z_4.js";const G={title:"Komponenter/Checkbox",component:t,args:{value:"kjekk",name:"checkbox",children:"Kjekk boks",indeterminate:!1}},e={name:"Checkbox"},o={render:a=>m.jsx(n,{legend:"Kontaktmetoder",children:c.map(r=>s.createElement(t,{...e.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},S=["CheckboxStory","CheckboxGroup"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Checkbox"
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <Checkbox {...CheckboxStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </Checkbox>)}
        </FieldGroup>
}`,...o.parameters?.docs?.source}}};export{o as CheckboxGroup,e as CheckboxStory,S as __namedExportsOrder,G as default};
