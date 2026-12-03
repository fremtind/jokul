import{r as p,j as i}from"./iframe-CgKs5QXu.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-BmdkoKIX.js";import{CheckboxStory as c}from"./Checkbox.stories-Dt6tiCOp.js";import d from"./Help.stories-BHwRWitq.js";import k from"./RadioButton.stories-CKBX-rtF.js";import{RadioPanel as u}from"./RadioPanel.stories-DNwMtKt3.js";import{F as g}from"./FieldGroup-Cohmae5M.js";import{C as h}from"./Checkbox-CbVRnU6K.js";import{R as b}from"./RadioPanel-R5CEuDIU.js";import{H as x}from"./Help-DZKCxi-m.js";import{R as C}from"./RadioButton-BjGbO5dv.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-Dg6KQGBd.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-Ch39kvuy.js";import"./SlotComponent-BFvNjyAa.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-C3KcMe8i.js";import"./usePreviousValue-BRGsed8K.js";import"./Loader-EX5fUXgv.js";import"./useDelayedRender-C7HInpCZ.js";import"./useId-D05lh-GQ.js";import"./Label-DtzuMg4D.js";import"./SupportLabel-COEDSdp4.js";import"./SuccessIcon-CMvH34MW.js";import"./Icon-mlHYTyjt.js";import"./WarningIcon-D9Qj0Jdo.js";import"./Text-Dbs02zmu.js";import"./BaseRadioButton.stories-D5uhQm0W.js";import"./BaseRadioButton-Dv_572Rv.js";import"./Title-BAsIC6rt.js";import"./Card-BBGDNQ32.js";import"./Tag-Biv3sd9G.js";import"./ExpandablePanel-qVnOuKT-.js";import"./useAnimatedHeightBetween-CJDPU65K.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-k2TJQkEa.js";import"./Expander-BKnQpm6B.js";import"./ChevronDownIcon-CtVWcPVS.js";import"./ChevronUpIcon-kSgNNdRi.js";import"./ListItem-LJqDaUgl.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
