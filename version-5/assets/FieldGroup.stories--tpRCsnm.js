import{r as p,j as i}from"./iframe-_83trHJ5.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-B7BZnZze.js";import{CheckboxStory as c}from"./Checkbox.stories-CxZbew6u.js";import d from"./Help.stories-CGFz-IpY.js";import k from"./RadioButton.stories-DtFNO-DF.js";import{RadioPanel as u}from"./RadioPanel.stories-BA1fa2mS.js";import{F as g}from"./FieldGroup-C6ga_U1y.js";import{C as h}from"./Checkbox-F4-cORer.js";import{R as b}from"./RadioPanel-JGKBs_YW.js";import{H as x}from"./Help-CX-nBDm3.js";import{R as C}from"./RadioButton-C8B5WKyn.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-VIhnUq7d.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-Cqi_XAYx.js";import"./SlotComponent-DxS1XqjL.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BPm9MMsz.js";import"./usePreviousValue-D7dViwqa.js";import"./Loader-Dc3Uby-v.js";import"./useDelayedRender-sTSOE39z.js";import"./useId-DDHx1mQD.js";import"./Label-DaukgqFP.js";import"./SupportLabel-BD6verlh.js";import"./SuccessIcon-22A65a3g.js";import"./Icon-BXU5Denn.js";import"./WarningIcon-DYRLxGRM.js";import"./Text-BS07fCVD.js";import"./BaseRadioButton.stories-CY4Mp1Pp.js";import"./BaseRadioButton-BQ09Smap.js";import"./Title-DlVwUBE3.js";import"./Card-CfkILiEo.js";import"./Tag-BC5tIvqc.js";import"./ExpandablePanel-BEEN3PqV.js";import"./useAnimatedHeightBetween-Db_-tWrv.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-DuIedJWJ.js";import"./Expander-CZ9YdqcS.js";import"./ChevronDownIcon-UiAF7J59.js";import"./ChevronUpIcon-CGtGS0i7.js";import"./ListItem-DjpeYbA_.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
