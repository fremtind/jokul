import{r as a,j as p}from"./iframe-DmM2TjU9.js";import{c as m}from"./contactChoices-BqDGeJnV.js";import{CheckboxStory as i}from"./Checkbox.stories-Dxyt1R4y.js";import{H as s,m as n}from"./Help.stories-BXO_XuoL.js";import c from"./RadioButton.stories-hdmj6jqo.js";import{F as d}from"./FieldGroup-CaVzzKa9.js";import{C as l}from"./Checkbox-Cjn8rJDG.js";import{R as u}from"./RadioButton-BRWl33BM.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./Icon-BVW3apcq.js";import"./Button-DW5XAKMp.js";import"./usePreviousValue-DQoYlxaC.js";import"./Loader-DkzGx2dl.js";import"./useDelayedRender-AvhLkPbo.js";/* empty css               *//* empty css               */import"./Flex-YuL5c5dt.js";import"./SlotComponent-BJJpvWfz.js";import"./mergeRefs-_7lZvp9j.js";import"./BaseRadioButton.stories-BlGsyjoa.js";import"./BaseRadioButton-DzKJke3I.js";import"./useId-B2AKfNyO.js";/* empty css               */import"./Label-COb0xqst.js";import"./SupportLabel-D8hvaF7R.js";import"./WarningIcon-3YaYqY1k.js";const w={title:"Komponenter/Field Group",component:d,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:m.map(o=>a.createElement(u,{...c.args,key:o,value:o,name:"Kontaktmetode(r)"},o))}},e={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:m.map(o=>a.createElement(l,{...i.args,key:o,value:o,name:"kontaktmetode"},o))}},t={name:"Field Group med tooltip",args:{tooltip:p.jsx(s,{...n.args})}},z=["RadioGroup","FieldGroupCheckboxGroup","GroupWithTooltip"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
