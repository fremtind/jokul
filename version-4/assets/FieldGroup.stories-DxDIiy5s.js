import{r as a,j as p}from"./iframe-D18LW2Ri.js";import{c as m}from"./contactChoices-BqDGeJnV.js";import{CheckboxStory as i}from"./Checkbox.stories-Dz4g5YmW.js";import{H as s,m as n}from"./Help.stories-_M6ekXsX.js";import c from"./RadioButton.stories-B2IRn0vA.js";import{F as d}from"./FieldGroup-B5miAOVR.js";import{C as l}from"./Checkbox-DNoRKfUR.js";import{R as u}from"./RadioButton-D814iceH.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./Icon-DJcnbaQb.js";import"./Button-BOm-VUKJ.js";import"./usePreviousValue-BM0tRJi_.js";import"./Loader-B9wqjY_U.js";import"./useDelayedRender-B6OVvIyU.js";/* empty css               *//* empty css               */import"./Flex-QhltaO-w.js";import"./SlotComponent-plcJCSU3.js";import"./mergeRefs-_7lZvp9j.js";import"./BaseRadioButton.stories-BAQxlhXI.js";import"./BaseRadioButton-Da2_rfmu.js";import"./useId-DTzNrN4u.js";/* empty css               */import"./Label-DRw_9kuX.js";import"./SupportLabel-DxqVOiv8.js";import"./WarningIcon-BOdrvprJ.js";const w={title:"Komponenter/Field Group",component:d,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:m.map(o=>a.createElement(u,{...c.args,key:o,value:o,name:"Kontaktmetode(r)"},o))}},e={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:m.map(o=>a.createElement(l,{...i.args,key:o,value:o,name:"kontaktmetode"},o))}},t={name:"Field Group med tooltip",args:{tooltip:p.jsx(s,{...n.args})}},z=["RadioGroup","FieldGroupCheckboxGroup","GroupWithTooltip"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
