import{r as p,j as i}from"./iframe-DpSZ7ucf.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CYquzbRm.js";import{CheckboxStory as c}from"./Checkbox.stories-Dir2Jgu3.js";import d from"./Help.stories-lo6q0YDg.js";import k from"./RadioButton.stories-B5LdRH_7.js";import{RadioPanel as u}from"./RadioPanel.stories-DGI2ftac.js";import{F as g}from"./FieldGroup-BJY0etYZ.js";import{C as h}from"./Checkbox-DtGgrPAu.js";import{R as b}from"./RadioPanel-PKfh9j0v.js";import{H as x}from"./Help-BYIyhVvw.js";import{R as C}from"./RadioButton-YvBWDpFQ.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CHO49Jc6.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-cvodUKxt.js";import"./SlotComponent-CPjQ3_Sn.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-B9Sp4Iqd.js";import"./usePreviousValue-CY8iAlsv.js";import"./Loader-BAOs5d--.js";import"./useDelayedRender-Cm4oeB8D.js";import"./useId-Dvegnzcr.js";import"./Label-DHaKfgmT.js";import"./SupportLabel-TcEu2kCC.js";import"./SuccessIcon-DHBSqach.js";import"./Icon-3NAb7tr1.js";import"./WarningIcon-DXTld2gi.js";import"./Text-3s2yYTGZ.js";import"./BaseRadioButton.stories-C8s0Yi3k.js";import"./BaseRadioButton-D2IcHM3i.js";import"./Title-Dq2ulI2k.js";import"./Card-DrVUmn7x.js";import"./Tag-BSiNd-Pq.js";import"./ExpandablePanel-XtDrmj17.js";import"./useAnimatedHeightBetween--lAMCNMQ.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DnDhJFf0.js";import"./Expander-6hCPb7NH.js";import"./ChevronDownIcon-Bp9dvoCc.js";import"./ChevronUpIcon-KNHMDF1v.js";import"./ListItem-BBZOgh1k.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
