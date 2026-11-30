import{j as m,r as s}from"./iframe-D2XXp7pJ.js";import{c}from"./contactChoices-BqDGeJnV.js";import{C as t}from"./Checkbox-DGbn2RCe.js";import{F as n}from"./FieldGroup-zn-gcO_9.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./useId-Dl0FmmoJ.js";import"./types-IsTkoTmK.js";import"./Label-C3_QMBLW.js";import"./SupportLabel-ePWssF4F.js";import"./SuccessIcon-BZ9hyxjx.js";import"./Icon-CpI9VHtJ.js";import"./WarningIcon-CMfCkJpM.js";import"./Text-Qa13BHnO.js";const G={title:"Komponenter/Checkbox",component:t,args:{value:"kjekk",name:"checkbox",children:"Kjekk boks",indeterminate:!1}},e={name:"Checkbox"},o={render:a=>m.jsx(n,{legend:"Kontaktmetoder",children:c.map(r=>s.createElement(t,{...e.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},S=["CheckboxStory","CheckboxGroup"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Checkbox"
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <Checkbox {...CheckboxStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </Checkbox>)}
        </FieldGroup>
}`,...o.parameters?.docs?.source}}};export{o as CheckboxGroup,e as CheckboxStory,S as __namedExportsOrder,G as default};
