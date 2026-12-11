import{r as p,j as i}from"./iframe-C2o8DXyS.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-ClM7Dl4c.js";import{CheckboxStory as c}from"./Checkbox.stories-YAygUB89.js";import d from"./Help.stories-DfK4v1yW.js";import k from"./RadioButton.stories-D9rWEGEO.js";import{RadioPanel as u}from"./RadioPanel.stories-Ck9NjjEt.js";import{F as g}from"./FieldGroup-BepixRYL.js";import{C as h}from"./Checkbox-CR_sjU9x.js";import{R as b}from"./RadioPanel-DzWRFXmq.js";import{H as x}from"./Help-DiRGyA9o.js";import{R as C}from"./RadioButton-TFjaUcRu.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DEF3oBDl.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-DbNyf16E.js";import"./SlotComponent-DdDBuKv1.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DgcqEZxl.js";import"./usePreviousValue-But-QT0K.js";import"./Loader-DC3wGcPd.js";import"./useDelayedRender-Bo7RFUDb.js";import"./useId-PaSunOLO.js";import"./Label-4_Ua_cFS.js";import"./SupportLabel-DSlnYMS3.js";import"./SuccessIcon-BMcwnlS4.js";import"./Icon-CjN391n1.js";import"./WarningIcon-BL_5NkTv.js";import"./Text-DdMujbp6.js";import"./BaseRadioButton.stories-CdZN7QRB.js";import"./BaseRadioButton-Cdb9OM5h.js";import"./Title-WbCsEJE6.js";import"./Card-BnkooHbM.js";import"./Tag-CeuJ_Ida.js";import"./ExpandablePanel-CqNsEqMo.js";import"./useAnimatedHeightBetween-GTImGQYR.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-D693SLLU.js";import"./Expander-5L2ONREC.js";import"./ChevronDownIcon-D5vthkm1.js";import"./ChevronUpIcon-By_hDzDa.js";import"./ListItem-BpofiI-D.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
