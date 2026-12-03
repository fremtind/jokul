import{r as a,j as p}from"./iframe-B-cCfdP8.js";import{c as m}from"./contactChoices-BqDGeJnV.js";import{CheckboxStory as i}from"./Checkbox.stories-CjhlbYI3.js";import{H as s,m as n}from"./Help.stories-V91Wv08T.js";import c from"./RadioButton.stories-DeLR_wx0.js";import{F as d}from"./FieldGroup-pd1qRcJw.js";import{C as l}from"./Checkbox-DydWeAqq.js";import{R as u}from"./RadioButton-CZjjSRWS.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./Icon-yFoSQFB5.js";import"./Button-8QTf5MJq.js";import"./usePreviousValue--4itxsF-.js";import"./Loader-ndRzURIv.js";import"./useDelayedRender-DEu_mmGG.js";/* empty css               *//* empty css               */import"./Flex-BRm4Fa14.js";import"./SlotComponent-B3DPKGOr.js";import"./mergeRefs-_7lZvp9j.js";import"./BaseRadioButton.stories-DKTREcEP.js";import"./BaseRadioButton-D0I_vxap.js";import"./useId-Rs8CAs8b.js";/* empty css               */import"./Label-FW-hTQH-.js";import"./SupportLabel-8PCVxPVM.js";import"./WarningIcon-By6Plmw7.js";const w={title:"Komponenter/Field Group",component:d,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:m.map(o=>a.createElement(u,{...c.args,key:o,value:o,name:"Kontaktmetode(r)"},o))}},e={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:m.map(o=>a.createElement(l,{...i.args,key:o,value:o,name:"kontaktmetode"},o))}},t={name:"Field Group med tooltip",args:{tooltip:p.jsx(s,{...n.args})}},z=["RadioGroup","FieldGroupCheckboxGroup","GroupWithTooltip"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
