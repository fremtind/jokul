import{r as p,j as i}from"./iframe-BBcpn0MB.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-wFtqyvh-.js";import{CheckboxStory as c}from"./Checkbox.stories-Bj23JptV.js";import d from"./Help.stories-Ee8uBYc9.js";import k from"./RadioButton.stories-M_vgGJkW.js";import{RadioPanel as u}from"./RadioPanel.stories-DpU7rktx.js";import{F as g}from"./FieldGroup-Cwt9QGag.js";import{C as h}from"./Checkbox-OHfHknRe.js";import{R as b}from"./RadioPanel-YWQMLjIo.js";import{H as x}from"./Help-CTZb-ew_.js";import{R as C}from"./RadioButton-Bv9wTzqC.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DxR2ZDGb.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-D29AAPm1.js";import"./SlotComponent-DuJVivYc.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BU4myGI2.js";import"./usePreviousValue-DDXNKT18.js";import"./Loader-BYKi1JZt.js";import"./useDelayedRender-Nb5il2ED.js";import"./useId-DViHM4Wm.js";import"./Label-DTlc5Xy6.js";import"./SupportLabel-DEm67QfB.js";import"./SuccessIcon-ICXU-YfQ.js";import"./Icon-Q_iKe101.js";import"./WarningIcon-CwAQhUj5.js";import"./BaseRadioButton.stories-CNRChzKu.js";import"./BaseRadioButton-CnAtuglC.js";import"./Title-BI4UWv1o.js";import"./Card-D-itsDw3.js";import"./Text-DF0d64l7.js";import"./Tag-CQHvN8Pk.js";import"./ExpandablePanel-DEU1bD-H.js";import"./useAnimatedHeightBetween-CpFVPuXU.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-Dh-7kfhR.js";import"./Expander-BadfayPA.js";import"./ChevronUpIcon-DEQ5jS-4.js";import"./ListItem-Dc7Sk8Tx.js";const ie={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},se=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
