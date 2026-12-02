import{r as p,j as i}from"./iframe-BL88CkzE.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-T1-pbLuo.js";import{CheckboxStory as c}from"./Checkbox.stories-E1XfdTx7.js";import d from"./Help.stories-CBE6cr8M.js";import k from"./RadioButton.stories-BWyb-aZK.js";import{RadioPanel as u}from"./RadioPanel.stories-C-wiEoSU.js";import{F as g}from"./FieldGroup-DhwkQZHo.js";import{C as h}from"./Checkbox-DgNg05Ol.js";import{R as b}from"./RadioPanel-mowXe75v.js";import{H as x}from"./Help-CfLPPQsD.js";import{R as C}from"./RadioButton-D41PxglP.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-WZsV1Izg.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-BnpIkVYm.js";import"./SlotComponent-CLVHWn0m.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CqHORzzW.js";import"./usePreviousValue-C1VCGEKA.js";import"./Loader-CYWP_CYf.js";import"./useDelayedRender-BF76-Y4z.js";import"./useId-CVhYGnOn.js";import"./Label-DtxLRSNQ.js";import"./SupportLabel-Bu3Wo4Kq.js";import"./SuccessIcon-uyH9PoPx.js";import"./Icon-Ba-NdGa5.js";import"./WarningIcon-BN0EwVxG.js";import"./Text-CibZ5RfE.js";import"./BaseRadioButton.stories-_mS5Jyn6.js";import"./BaseRadioButton-DMLSSbbI.js";import"./Title-Ccx3BePg.js";import"./Card-kue5s6jx.js";import"./Tag-CjAjW2LC.js";import"./ExpandablePanel-BkmkZsXv.js";import"./useAnimatedHeightBetween-C_-gLwfK.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CaA7yTc4.js";import"./Expander-PK1uJrPo.js";import"./ChevronDownIcon-D_e31CvX.js";import"./ChevronUpIcon-Ct7iUSKv.js";import"./ListItem-DZlyDXjw.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio gruppe"
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "Checkbox gruppe",
  args: {
    legend: "Velg kontaktmetoder",
    children: contactChoices.map(value => <Checkbox {...CheckboxStory.args} key={value} value={value} name="kontaktmetode">
                {value}
            </Checkbox>)
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "Checkbox panel gruppe",
  args: {
    legend: "Velg kontaktmetoder",
    children: contactChoices.map(value => <CheckboxPanel {...CheckboxPanelStory.args} key={value} value={value} name="kontaktmetode" label={value}>
                {value}
            </CheckboxPanel>)
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "Radio panel gruppe",
  args: {
    legend: "Velg kontaktmetoder",
    children: contactChoices.map(value => <RadioPanel {...RadioPanelStory.args} key={value} value={value} name="kontaktmetode" label={value} />)
  }
}`,...t.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Field Group med tooltip",
  args: {
    tooltip: <Help {...HelpStories.args} />
  }
}`,...m.parameters?.docs?.source}}};export{r as FieldGroupCheckboxGroup,a as FieldGroupCheckboxPanelGroup,t as FieldGroupRadioPanelGroup,m as GroupWithTooltip,o as RadioGroup,le as __namedExportsOrder,se as default};
