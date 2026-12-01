import{j as m,r as s}from"./iframe-BQ6KDNRJ.js";import{c}from"./contactChoices-BqDGeJnV.js";import{C as t}from"./Checkbox-BCjqL0bR.js";import{F as n}from"./FieldGroup-DqettQW5.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./useId-Dmk8dbE6.js";import"./types-BlFGa32c.js";import"./Label-BaUNQJGM.js";import"./SupportLabel-CiUq959W.js";import"./SuccessIcon-DZR0w9v3.js";import"./Icon-C35bEpoF.js";import"./WarningIcon-C8y8KH00.js";const y={title:"Komponenter/Checkbox",component:t,args:{value:"kjekk",name:"checkbox",children:"Kjekk boks",indeterminate:!1}},e={name:"Checkbox"},o={render:a=>m.jsx(n,{legend:"Kontaktmetoder",children:c.map(r=>s.createElement(t,{...e.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},G=["CheckboxStory","CheckboxGroup"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Checkbox"
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <Checkbox {...CheckboxStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </Checkbox>)}
        </FieldGroup>
}`,...o.parameters?.docs?.source}}};export{o as CheckboxGroup,e as CheckboxStory,G as __namedExportsOrder,y as default};
