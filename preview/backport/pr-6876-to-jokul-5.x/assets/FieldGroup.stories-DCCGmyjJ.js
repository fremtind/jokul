import{r as p,j as i}from"./iframe-CgUzYC2H.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CaNd6Jft.js";import{CheckboxStory as c}from"./Checkbox.stories-B7Y2nvG4.js";import d from"./Help.stories-99kCAoss.js";import k from"./RadioButton.stories-Y-FNUiGu.js";import{RadioPanel as u}from"./RadioPanel.stories-DMtMMIEA.js";import{F as g}from"./FieldGroup-Da7rWQHY.js";import{C as h}from"./Checkbox-B_SiTjLN.js";import{R as b}from"./RadioPanel-D3bBnaQX.js";import{H as x}from"./Help-D9HivnLK.js";import{R as C}from"./RadioButton-1Vjox-5F.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-C9ffabwG.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-B1hfeH7E.js";import"./SlotComponent-Cr98Et69.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-B2gg7UPz.js";import"./usePreviousValue-CJ-rS8FW.js";import"./Loader-C7zX2_YQ.js";import"./useDelayedRender-CjaJcCJA.js";import"./useId-BjBAQCAv.js";import"./Label-DKNvJOPi.js";import"./SupportLabel-SEXiy1hL.js";import"./SuccessIcon-DrlECrwF.js";import"./Icon-DP_sw2it.js";import"./WarningIcon-DhP1uti-.js";import"./Text-CU_OJCO4.js";import"./BaseRadioButton.stories-DdG0z1rg.js";import"./BaseRadioButton-kO_lWO2m.js";import"./Title-Buy57PoF.js";import"./Card-B4KBs_mo.js";import"./Tag-gr911IDZ.js";import"./ExpandablePanel-CkWyQA10.js";import"./useAnimatedHeightBetween-Dxg_mHVk.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-DwvpXANa.js";import"./Expander-DZiK6dYE.js";import"./ChevronDownIcon-CBN0g5Rv.js";import"./ChevronUpIcon-DIVZ04S_.js";import"./ListItem-CXRM3Ibm.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
