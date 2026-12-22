import{r as p,j as i}from"./iframe-DgF7vW_D.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-ChCyIqX0.js";import{CheckboxStory as c}from"./Checkbox.stories-CkXqQfYq.js";import d from"./Help.stories-DHw9JZUF.js";import k from"./RadioButton.stories-Dcw3dqcZ.js";import{RadioPanel as u}from"./RadioPanel.stories-DdwG0Biy.js";import{F as g}from"./FieldGroup-PxMuXOHq.js";import{C as h}from"./Checkbox-Dwtf2qjn.js";import{R as b}from"./RadioPanel-qzJz3Kdc.js";import{H as x}from"./Help-hRpFTzXc.js";import{R as C}from"./RadioButton-Dkiw1wqh.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DIk4qBKl.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-X-GsjVpM.js";import"./SlotComponent-Dr30mT_y.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DFsyibu_.js";import"./usePreviousValue-B3Weh0GQ.js";import"./Loader-CF1bTpKe.js";import"./useDelayedRender-qnwU4sUU.js";import"./useId-DpF4DIfx.js";import"./Label-Biw5DpRF.js";import"./SupportLabel-CcB4cwXv.js";import"./SuccessIcon-C9MBHKca.js";import"./Icon-CXN4mC67.js";import"./WarningIcon-BW61bH9R.js";import"./Text-C7H6AEyv.js";import"./BaseRadioButton.stories-D5ksdN0G.js";import"./BaseRadioButton-Oocnhign.js";import"./Title-BkLkSXyg.js";import"./Card-D3UPEEJV.js";import"./Tag-DQYcDFhI.js";import"./ExpandablePanel-DiB-oZCi.js";import"./useAnimatedHeightBetween-DuoNzvSA.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-C2zwGnEI.js";import"./Expander-lFkMpi77.js";import"./ChevronDownIcon-QXvu7lv2.js";import"./ChevronUpIcon-CDzGh2sH.js";import"./ListItem-cOS93oWB.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
