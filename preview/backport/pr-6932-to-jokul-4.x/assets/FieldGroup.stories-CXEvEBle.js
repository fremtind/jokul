import{r as a,j as p}from"./iframe-DQMgNetO.js";import{c as m}from"./contactChoices-BqDGeJnV.js";import{CheckboxStory as i}from"./Checkbox.stories-BNkqTq5X.js";import{H as s,m as n}from"./Help.stories-CnVi3dvQ.js";import c from"./RadioButton.stories-B-O9pkwx.js";import{F as d}from"./FieldGroup-BnVno-_Z.js";import{C as l}from"./Checkbox-D43k58Vf.js";import{R as u}from"./RadioButton-CLpey8Ec.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./Icon-Bsf44RCE.js";import"./Button-Cr15qG9u.js";import"./usePreviousValue-CDUnEIVH.js";import"./Loader-C4xVaKr_.js";import"./useDelayedRender-DCQAKIjr.js";/* empty css               *//* empty css               */import"./Flex-C0k3urX_.js";import"./SlotComponent-B7AE1yQh.js";import"./mergeRefs-_7lZvp9j.js";import"./BaseRadioButton.stories-Da5OWmKt.js";import"./BaseRadioButton-CsH62BKC.js";import"./useId-DLMlhPFW.js";/* empty css               */import"./Label-DfbeE7qa.js";import"./SupportLabel-BBcZGTXZ.js";import"./WarningIcon-KQJEMSXX.js";const w={title:"Komponenter/Field Group",component:d,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:m.map(o=>a.createElement(u,{...c.args,key:o,value:o,name:"Kontaktmetode(r)"},o))}},e={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:m.map(o=>a.createElement(l,{...i.args,key:o,value:o,name:"kontaktmetode"},o))}},t={name:"Field Group med tooltip",args:{tooltip:p.jsx(s,{...n.args})}},z=["RadioGroup","FieldGroupCheckboxGroup","GroupWithTooltip"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
