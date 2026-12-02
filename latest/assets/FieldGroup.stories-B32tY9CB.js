import{r as p,j as i}from"./iframe-BIKLfpsz.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-BBvK4HFs.js";import{CheckboxStory as c}from"./Checkbox.stories-sMQQ0Z4k.js";import d from"./Help.stories-BXT1yfP7.js";import k from"./RadioButton.stories-D616v0yw.js";import{RadioPanel as u}from"./RadioPanel.stories-Br9dV3wU.js";import{F as g}from"./FieldGroup-BC0qPgwf.js";import{C as h}from"./Checkbox-HFCW1oeQ.js";import{R as b}from"./RadioPanel-CGcxTsfD.js";import{H as x}from"./Help-C6G36YoC.js";import{R as C}from"./RadioButton-D2anUK7f.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CSi_XetE.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-CHAO3P9t.js";import"./SlotComponent-ONJiV6o2.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Ceg_Mmuf.js";import"./usePreviousValue-CpqE4eIB.js";import"./Loader-CqcuBX2v.js";import"./useDelayedRender-C6E6h90c.js";import"./useId-CcX24lSM.js";import"./Label-DV_N2fct.js";import"./SupportLabel-DHVzpd6a.js";import"./SuccessIcon-D9upVP8h.js";import"./Icon-Cy8temNp.js";import"./WarningIcon-CE7HMvtP.js";import"./Text-B_Q0p0_h.js";import"./BaseRadioButton.stories-D6Jbcyp2.js";import"./BaseRadioButton-B8W7n2s3.js";import"./Title-DzBKxdSt.js";import"./Card-UfbolbG8.js";import"./Tag-Bg9Gw5yH.js";import"./ExpandablePanel-Diz9oQEo.js";import"./useAnimatedHeightBetween-DMwBx2R3.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-SsZfwguX.js";import"./Expander-BiLpVH-G.js";import"./ChevronDownIcon-DIHLEubA.js";import"./ChevronUpIcon-C12VRxbJ.js";import"./ListItem-D08AoBDW.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
