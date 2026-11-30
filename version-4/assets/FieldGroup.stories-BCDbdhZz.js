import{r as a,j as p}from"./iframe-BpbUpQOe.js";import{c as m}from"./contactChoices-BqDGeJnV.js";import{CheckboxStory as i}from"./Checkbox.stories-m1qEbrYG.js";import{H as s,m as n}from"./Help.stories-Dhv4t2Yo.js";import c from"./RadioButton.stories-CrzyfP13.js";import{F as d}from"./FieldGroup-nGA9OZ02.js";import{C as l}from"./Checkbox-PK899Gp3.js";import{R as u}from"./RadioButton-Dk-OTAjJ.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./Icon-C8KAXXO4.js";import"./Button-B7oMJjIX.js";import"./usePreviousValue-DMEmAGWQ.js";import"./Loader-DiuJha_N.js";import"./useDelayedRender-CwGYOVOv.js";/* empty css               *//* empty css               */import"./Flex-QOPwX-Az.js";import"./SlotComponent-JWrf3HVB.js";import"./mergeRefs-_7lZvp9j.js";import"./BaseRadioButton.stories-KloUEuWS.js";import"./BaseRadioButton-DoEba0Lk.js";import"./useId-CDTuhnJi.js";/* empty css               */import"./Label-BWUjaMM6.js";import"./SupportLabel-l_eycUY0.js";import"./WarningIcon-Cm39Yn1h.js";const w={title:"Komponenter/Field Group",component:d,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:m.map(o=>a.createElement(u,{...c.args,key:o,value:o,name:"Kontaktmetode(r)"},o))}},e={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:m.map(o=>a.createElement(l,{...i.args,key:o,value:o,name:"kontaktmetode"},o))}},t={name:"Field Group med tooltip",args:{tooltip:p.jsx(s,{...n.args})}},z=["RadioGroup","FieldGroupCheckboxGroup","GroupWithTooltip"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
