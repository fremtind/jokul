import{r as a,j as p}from"./iframe-BlL2_Ern.js";import{c as m}from"./contactChoices-BqDGeJnV.js";import{CheckboxStory as i}from"./Checkbox.stories-DbgefxPb.js";import{H as s,m as n}from"./Help.stories-B5T86uYA.js";import c from"./RadioButton.stories-CpBnr0OQ.js";import{F as d}from"./FieldGroup-ZA81yEav.js";import{C as l}from"./Checkbox-DqwzX1tm.js";import{R as u}from"./RadioButton-2rXbyHKH.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./Icon-itnsH6oi.js";import"./Button-DCTJ4ktN.js";import"./usePreviousValue-DOvPYIaV.js";import"./Loader-BeNLhMsK.js";import"./useDelayedRender-DkJZ73Oz.js";/* empty css               *//* empty css               */import"./Flex-8Z7zuD2H.js";import"./SlotComponent-D1A96EFG.js";import"./mergeRefs-_7lZvp9j.js";import"./BaseRadioButton.stories-DXXVcsl6.js";import"./BaseRadioButton-QNn-bfx1.js";import"./useId-Bw2-dT_m.js";/* empty css               */import"./Label-BXMaUN8m.js";import"./SupportLabel-7OhkWS1_.js";import"./WarningIcon-CpIQr9EM.js";const w={title:"Komponenter/Field Group",component:d,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:m.map(o=>a.createElement(u,{...c.args,key:o,value:o,name:"Kontaktmetode(r)"},o))}},e={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:m.map(o=>a.createElement(l,{...i.args,key:o,value:o,name:"kontaktmetode"},o))}},t={name:"Field Group med tooltip",args:{tooltip:p.jsx(s,{...n.args})}},z=["RadioGroup","FieldGroupCheckboxGroup","GroupWithTooltip"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Radio gruppe"
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "Checkbox gruppe",
  args: {
    legend: "Velg kontaktmetoder",
    children: contactChoices.map(value => <Checkbox {...CheckboxStory.args} key={value} value={value} name="kontaktmetode">
                {value}
            </Checkbox>)
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "Field Group med tooltip",
  args: {
    tooltip: <Help {...HelpStories.args} />
  }
}`,...t.parameters?.docs?.source}}};export{r as FieldGroupCheckboxGroup,t as GroupWithTooltip,e as RadioGroup,z as __namedExportsOrder,w as default};
