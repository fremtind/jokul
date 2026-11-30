import{r as p,j as i}from"./iframe-DNdd3OEp.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-BQzbaqjK.js";import{CheckboxStory as c}from"./Checkbox.stories-DE279ZO3.js";import d from"./Help.stories-kA478USf.js";import k from"./RadioButton.stories-aNQKzyiS.js";import{RadioPanel as u}from"./RadioPanel.stories-D3eoT7Q-.js";import{F as g}from"./FieldGroup-DlVMtXGl.js";import{C as h}from"./Checkbox-C0-JpVjn.js";import{R as b}from"./RadioPanel-BhS-mlQC.js";import{H as x}from"./Help-BySxRwEa.js";import{R as C}from"./RadioButton-BxgVKF-V.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-ImL6HsGB.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-Dn0iqIKT.js";import"./SlotComponent-BJu8lBYj.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BGSYuDja.js";import"./usePreviousValue-BZwzSKNT.js";import"./Loader-C3ycI6zq.js";import"./useDelayedRender-CPnKIrCn.js";import"./BaseRadioButton.stories-D8pHmfgI.js";import"./BaseRadioButton-J6f00MQO.js";import"./useId-B1l7YOXE.js";import"./Title-B7OXeRyb.js";import"./Card-CdVer5pU.js";import"./Text-C1TUQVMo.js";import"./Tag-DvYKoLnQ.js";import"./ExpandablePanel-oguPvei7.js";import"./useAnimatedHeightBetween-Dq7jwZid.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-C2KcukpV.js";import"./Expander-CivTepcB.js";import"./ChevronDownIcon-M9x36Ftq.js";import"./Icon-DNH75_ka.js";import"./ChevronUpIcon-j14s0pgR.js";import"./ListItem-DANU2gnX.js";import"./Label-C416V3su.js";import"./SupportLabel-37pr90s0.js";import"./SuccessIcon-CFY3I4aT.js";import"./WarningIcon-BEbi_1TI.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
