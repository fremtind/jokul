import{r as p,j as i}from"./iframe-BLEq-PfV.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CbuL0VSi.js";import{CheckboxStory as c}from"./Checkbox.stories-BkCfyzGB.js";import d from"./Help.stories-aWWS2fq_.js";import k from"./RadioButton.stories-aZO_OZKj.js";import{RadioPanel as u}from"./RadioPanel.stories-eDFjce-A.js";import{F as g}from"./FieldGroup-DeLaG0R2.js";import{C as h}from"./Checkbox-CT2ru2zC.js";import{R as b}from"./RadioPanel-Cgh8d6CC.js";import{H as x}from"./Help-_v7F4k4m.js";import{R as C}from"./RadioButton-CZdkfLMX.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-HXdawTkS.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-CNQTMKDH.js";import"./SlotComponent-wIdzQ4oR.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BihaPw5S.js";import"./usePreviousValue-DxFS-enT.js";import"./Loader-B9fJqspO.js";import"./useDelayedRender-BZrFr78S.js";import"./useId-CQihiPAZ.js";import"./Label-DV5Ygntl.js";import"./SupportLabel-BxRSQVl-.js";import"./SuccessIcon-CwYlS4Jw.js";import"./Icon-Cg8aWH1j.js";import"./WarningIcon-CcKCAY4j.js";import"./Text-Bo2JmycQ.js";import"./BaseRadioButton.stories-CuuW1YOQ.js";import"./BaseRadioButton-CEF7bb_e.js";import"./Title-DN0RLJk3.js";import"./Card-CAJBrYA8.js";import"./Tag-grBAWa2z.js";import"./ExpandablePanel-DOHy13Tq.js";import"./useAnimatedHeightBetween-BXIj9ZbI.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-DUsgSdcm.js";import"./Expander-CkKe-8j6.js";import"./ChevronDownIcon-DzUWBZ8N.js";import"./ChevronUpIcon-DTIgV67a.js";import"./ListItem-DJm2mN0a.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
