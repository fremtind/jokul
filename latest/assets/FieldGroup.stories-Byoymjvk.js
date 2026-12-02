import{r as p,j as i}from"./iframe-BryjuIqZ.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-BTqPMslI.js";import{CheckboxStory as c}from"./Checkbox.stories-XSbBKOP3.js";import d from"./Help.stories-B8OzdVjw.js";import k from"./RadioButton.stories-GiXsrF0B.js";import{RadioPanel as u}from"./RadioPanel.stories-C-2AerSv.js";import{F as g}from"./FieldGroup-VGTay2Sz.js";import{C as h}from"./Checkbox-C2ciiC4q.js";import{R as b}from"./RadioPanel-4n-KQVj6.js";import{H as x}from"./Help-598eduV8.js";import{R as C}from"./RadioButton-B0X-fwaP.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BckpD8je.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-BfPlBpIP.js";import"./SlotComponent-CU_Rdwh0.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DINhUu81.js";import"./usePreviousValue-D4PFw0yf.js";import"./Loader-ZODRBMcT.js";import"./useDelayedRender-BME5yJVD.js";import"./useId-C44XbvUa.js";import"./Label-vANNNdXm.js";import"./SupportLabel-CeTUFhQL.js";import"./SuccessIcon-Hzwb32-H.js";import"./Icon-BXAVC_2e.js";import"./WarningIcon-BqFnTdr4.js";import"./Text-CldbQiLt.js";import"./BaseRadioButton.stories-m-N5AmkD.js";import"./BaseRadioButton-CSIWSeVz.js";import"./Title-Cj01hrbF.js";import"./Card-DvTagydV.js";import"./Tag-De3mvCIe.js";import"./ExpandablePanel-B6afNh7e.js";import"./useAnimatedHeightBetween-B0aabKfT.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-Dr8aLqLe.js";import"./Expander-Cbp5vnqD.js";import"./ChevronUpIcon-vWqrdbIH.js";import"./ListItem-BqZKgGee.js";const ie={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},se=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};export{r as FieldGroupCheckboxGroup,a as FieldGroupCheckboxPanelGroup,t as FieldGroupRadioPanelGroup,m as GroupWithTooltip,o as RadioGroup,se as __namedExportsOrder,ie as default};
