import{r as a,j as p}from"./iframe-BmEbsppK.js";import{c as m}from"./contactChoices-BqDGeJnV.js";import{CheckboxStory as i}from"./Checkbox.stories-DrEJtAzl.js";import{H as s,m as n}from"./Help.stories-MSgfpp0T.js";import c from"./RadioButton.stories-BSNb1sos.js";import{F as d}from"./FieldGroup-BCfSIcyh.js";import{C as l}from"./Checkbox-P_Dneph1.js";import{R as u}from"./RadioButton-C2NGjClZ.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./Icon-B8-Zo9Bk.js";import"./Button-p1vwjkIo.js";import"./usePreviousValue-BqYhhz8c.js";import"./Loader-DIcoWHRv.js";import"./useDelayedRender-B747JXy9.js";/* empty css               *//* empty css               */import"./Flex-BBNMgEGU.js";import"./SlotComponent-CKKP2LLY.js";import"./mergeRefs-_7lZvp9j.js";import"./BaseRadioButton.stories-CNAWgFzg.js";import"./BaseRadioButton-DqgwISYv.js";import"./useId-DmSeU4zJ.js";/* empty css               */import"./Label-CXlXBH-l.js";import"./SupportLabel-ChqurVaQ.js";import"./WarningIcon-DUeOJ_AE.js";const w={title:"Komponenter/Field Group",component:d,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:m.map(o=>a.createElement(u,{...c.args,key:o,value:o,name:"Kontaktmetode(r)"},o))}},e={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:m.map(o=>a.createElement(l,{...i.args,key:o,value:o,name:"kontaktmetode"},o))}},t={name:"Field Group med tooltip",args:{tooltip:p.jsx(s,{...n.args})}},z=["RadioGroup","FieldGroupCheckboxGroup","GroupWithTooltip"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
