import{r as p,j as i}from"./iframe-B1rFZlNs.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-Bsl6RGJ6.js";import{CheckboxStory as c}from"./Checkbox.stories-CUfl-OlX.js";import d from"./Help.stories-CAp7C0R5.js";import k from"./RadioButton.stories-BnKBt0qD.js";import{RadioPanel as u}from"./RadioPanel.stories-DLIvGdZs.js";import{F as g}from"./FieldGroup-DvIh4cVP.js";import{C as h}from"./Checkbox-DQs6_Vrl.js";import{R as b}from"./RadioPanel-DBI-dtxc.js";import{H as x}from"./Help-CSTWazjp.js";import{R as C}from"./RadioButton-CEvLDFZf.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-Buhf1Mzh.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-WmVEjC4P.js";import"./SlotComponent-Ckgu_UST.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Ckpvp_Wa.js";import"./usePreviousValue-DUOyYbXG.js";import"./Loader-CjP9k6bd.js";import"./useDelayedRender-FrKRsUu0.js";import"./BaseRadioButton.stories-Bgohz2zz.js";import"./BaseRadioButton-Ctar2M-k.js";import"./useId-BMSfRj9s.js";import"./Title-CSDLPgJu.js";import"./Card-DVVLBXX9.js";import"./Text-CAYIVRVy.js";import"./Tag-C1d88sQv.js";import"./ExpandablePanel-g05dWYiC.js";import"./useAnimatedHeightBetween-BB1dkFL9.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-Ca9LRsXu.js";import"./Expander-CN1acs87.js";import"./ChevronDownIcon-Dp4giaqj.js";import"./Icon-DSQVW39e.js";import"./ChevronUpIcon-Y8XWhcPV.js";import"./ListItem-RdY7VwzD.js";import"./Label-CkaXnBBe.js";import"./SupportLabel-DXpH4pgT.js";import"./SuccessIcon-DKAfRrgo.js";import"./WarningIcon-Die07IHw.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
