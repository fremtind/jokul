import{r as p,j as i}from"./iframe-C-jAI3e-.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-DvIrfUa6.js";import{CheckboxStory as c}from"./Checkbox.stories-CYeXqdM8.js";import d from"./Help.stories-CgNcajTB.js";import k from"./RadioButton.stories-RCedSuCL.js";import{RadioPanel as u}from"./RadioPanel.stories-CHXADETR.js";import{F as g}from"./FieldGroup-DrRYLdTS.js";import{C as h}from"./Checkbox-CFl0v9N0.js";import{R as b}from"./RadioPanel-D9U_HBCU.js";import{H as x}from"./Help-CwMCInWn.js";import{R as C}from"./RadioButton-Pjx4B1yY.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BLZ6yeuB.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-BiKOTyt8.js";import"./SlotComponent-DhIuruEg.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-4cazIwAz.js";import"./usePreviousValue-C-X4cIAB.js";import"./Loader-D9i47VoQ.js";import"./useDelayedRender-CT5FGT6P.js";import"./useId-UkAFXV2C.js";import"./Label-B3TB8IS5.js";import"./SupportLabel-6n2ua4lw.js";import"./SuccessIcon-BnOSjvRG.js";import"./Icon-C_ArpixZ.js";import"./WarningIcon-BXBOhI5g.js";import"./Text-VGQjlS5I.js";import"./BaseRadioButton.stories-Hj-6k9jD.js";import"./BaseRadioButton-CPpqtgQw.js";import"./Title-CgG55pnV.js";import"./Card-Dw-T4Rzq.js";import"./Tag-DOKUYDZR.js";import"./ExpandablePanel-BrDr6197.js";import"./useAnimatedHeightBetween-Bjy6Ulmh.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-BbBp6KzI.js";import"./Expander-pkKQV5Pp.js";import"./ChevronDownIcon-CvPjfNp1.js";import"./ChevronUpIcon-ChveVRU8.js";import"./ListItem-DvqFibKd.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
