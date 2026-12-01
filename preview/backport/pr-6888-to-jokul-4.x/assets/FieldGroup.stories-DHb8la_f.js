import{r as a,j as p}from"./iframe-CgSDGVRB.js";import{c as m}from"./contactChoices-BqDGeJnV.js";import{CheckboxStory as i}from"./Checkbox.stories-6xs5AHnk.js";import{H as s,m as n}from"./Help.stories-DkQv8j4t.js";import c from"./RadioButton.stories-B1bH3Q6Y.js";import{F as d}from"./FieldGroup-aPfogaC8.js";import{C as l}from"./Checkbox-Cfzz78wx.js";import{R as u}from"./RadioButton-B_o-yhMK.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./Icon-DvCaW1ix.js";import"./Button-C3wb8rKz.js";import"./usePreviousValue-K4pt2qHB.js";import"./Loader-4lreAU9F.js";import"./useDelayedRender-uvnmXN8n.js";/* empty css               *//* empty css               */import"./Flex-DhlJ4ozG.js";import"./SlotComponent-BQ1xi7RO.js";import"./mergeRefs-_7lZvp9j.js";import"./BaseRadioButton.stories-C8VLbjoz.js";import"./BaseRadioButton-Bf0bCY51.js";import"./useId-Bgtr-cXK.js";/* empty css               */import"./Label-CtqCCReb.js";import"./SupportLabel-DN8qSDtt.js";import"./WarningIcon-CkeqlLPs.js";const w={title:"Komponenter/Field Group",component:d,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:m.map(o=>a.createElement(u,{...c.args,key:o,value:o,name:"Kontaktmetode(r)"},o))}},e={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:m.map(o=>a.createElement(l,{...i.args,key:o,value:o,name:"kontaktmetode"},o))}},t={name:"Field Group med tooltip",args:{tooltip:p.jsx(s,{...n.args})}},z=["RadioGroup","FieldGroupCheckboxGroup","GroupWithTooltip"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
