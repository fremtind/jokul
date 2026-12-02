import{r as p,j as i}from"./iframe-CCbhXqjc.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CVqszEWO.js";import{CheckboxStory as c}from"./Checkbox.stories-CRwCfWon.js";import d from"./Help.stories-TaUCNG_I.js";import k from"./RadioButton.stories-Bsiw0F4T.js";import{RadioPanel as u}from"./RadioPanel.stories-BRORYXR8.js";import{F as g}from"./FieldGroup-C9VjmEad.js";import{C as h}from"./Checkbox-CvHnhvdn.js";import{R as b}from"./RadioPanel-D0gG_jOE.js";import{H as x}from"./Help-8-5AahJG.js";import{R as C}from"./RadioButton-DFppDxrt.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-KPmeLpzt.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-B9dn5hQU.js";import"./SlotComponent-B5Nd8M6H.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CZwQUwBX.js";import"./usePreviousValue-DvB0wekm.js";import"./Loader-BSL5lY76.js";import"./useDelayedRender-BPQlVFdr.js";import"./useId-BfeMoDi3.js";import"./Label-BCEcwkrZ.js";import"./SupportLabel-hodiRv4N.js";import"./SuccessIcon-DAEyX7j6.js";import"./Icon-DN9QZYDU.js";import"./WarningIcon-Br0rKkpV.js";import"./Text-C74CbkYk.js";import"./BaseRadioButton.stories-DFuFl-LM.js";import"./BaseRadioButton-CjZp4MbR.js";import"./Title-D6i73VrS.js";import"./Card-DUYYPUPB.js";import"./Tag-CqPjkKKP.js";import"./ExpandablePanel-CWBzYaOt.js";import"./useAnimatedHeightBetween-i_0fE0hT.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DhdCoFNY.js";import"./Expander-K1KJ4Zix.js";import"./ChevronUpIcon-BgzOysO3.js";import"./ListItem-Cu_b3FRr.js";const ie={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},se=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
