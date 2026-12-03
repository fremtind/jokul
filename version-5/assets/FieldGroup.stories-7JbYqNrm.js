import{r as p,j as i}from"./iframe-DxQcmrYl.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-z23M0xD-.js";import{CheckboxStory as c}from"./Checkbox.stories-DGEWKCHU.js";import d from"./Help.stories-D0D1n1nu.js";import k from"./RadioButton.stories-DemD4Mkb.js";import{RadioPanel as u}from"./RadioPanel.stories-D4aDTvIa.js";import{F as g}from"./FieldGroup-ggdrkJKm.js";import{C as h}from"./Checkbox-ZJSTz9M1.js";import{R as b}from"./RadioPanel-C_ylADcL.js";import{H as x}from"./Help-CB4tKy2a.js";import{R as C}from"./RadioButton-CiJkh8LC.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BuT8Bval.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-BjwI0hBz.js";import"./SlotComponent-DYi343PA.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-IMwHPxTK.js";import"./usePreviousValue-wCg2KmLd.js";import"./Loader-DVYJe8VI.js";import"./useDelayedRender-BW66EiLY.js";import"./useId-NFeLZImx.js";import"./Label-Crvy3Q6w.js";import"./SupportLabel-DnZsFlsJ.js";import"./SuccessIcon-CpJXWkJd.js";import"./Icon-DAsSyiEU.js";import"./WarningIcon-1werlMev.js";import"./Text-OAJDvMiG.js";import"./BaseRadioButton.stories-Ctr_H27K.js";import"./BaseRadioButton-dnfmmD3J.js";import"./Title-5RGKW_Kr.js";import"./Card-D9_E12iy.js";import"./Tag-CjyJAIlv.js";import"./ExpandablePanel-PvvYQhg1.js";import"./useAnimatedHeightBetween-D_XubQTQ.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-Ckv2baJn.js";import"./Expander-DKWhxzwZ.js";import"./ChevronDownIcon-CnPDwsdx.js";import"./ChevronUpIcon-Mym6KQ-1.js";import"./ListItem-DlRVTy2I.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
