import{r as p,j as i}from"./iframe-pwjCLQBd.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-DOd6OAjp.js";import{CheckboxStory as c}from"./Checkbox.stories-Des97xMQ.js";import d from"./Help.stories-CKMa9WQ3.js";import k from"./RadioButton.stories-BsRCsWLw.js";import{RadioPanel as u}from"./RadioPanel.stories-DSDyMlRy.js";import{F as g}from"./FieldGroup-BaToClIc.js";import{C as h}from"./Checkbox-BsMBDiYG.js";import{R as b}from"./RadioPanel-BjqMEBRP.js";import{H as x}from"./Help-CvVheEjj.js";import{R as C}from"./RadioButton-F7uej0Mm.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-Z3tmfDkv.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-DjiKBjV_.js";import"./SlotComponent-D1A2PY7Y.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DEtftSro.js";import"./usePreviousValue-Dd8pp7Ap.js";import"./Loader-D5KZSikN.js";import"./useDelayedRender-DiKNct8G.js";import"./useId-DqloiqRV.js";import"./Label-DjgALFpl.js";import"./SupportLabel-BfUaFBCD.js";import"./SuccessIcon-xlp-qwgq.js";import"./Icon-CELtle2Q.js";import"./WarningIcon-B_WYYfx9.js";import"./Text-BIqk_z_4.js";import"./BaseRadioButton.stories-BSmNAnp3.js";import"./BaseRadioButton-z-Fw8xVm.js";import"./Title-D-hQ6L6h.js";import"./Card-DH-CpufZ.js";import"./Tag-DA3Ebjns.js";import"./ExpandablePanel-Cb60iTjA.js";import"./useAnimatedHeightBetween-BfMGsKWC.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CByEQo9o.js";import"./Expander-KG6hJr7o.js";import"./ChevronUpIcon-GULusODL.js";import"./ListItem-CpO-MRNT.js";const ie={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},se=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
