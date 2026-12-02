import{r as p,j as i}from"./iframe-CuoNCYUV.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CYbeLTQF.js";import{CheckboxStory as c}from"./Checkbox.stories-DV7AmfbG.js";import d from"./Help.stories-BFYLvHC6.js";import k from"./RadioButton.stories-BdhqiuIN.js";import{RadioPanel as u}from"./RadioPanel.stories-7fFZuAOL.js";import{F as g}from"./FieldGroup-BIxcIVSF.js";import{C as h}from"./Checkbox-DAHVDW2Y.js";import{R as b}from"./RadioPanel-CLbraNJk.js";import{H as x}from"./Help-D0zSTsbB.js";import{R as C}from"./RadioButton-BpK7mSSe.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-D0iMKwl7.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-K8HjzKgM.js";import"./SlotComponent-BSvn5Jfq.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-yUB23_LZ.js";import"./usePreviousValue-Cte2Dc34.js";import"./Loader-WAVd--6j.js";import"./useDelayedRender-CwYcq30S.js";import"./BaseRadioButton.stories-Bi1q7guf.js";import"./BaseRadioButton-CJk5-_uC.js";import"./useId-CeUelx-e.js";import"./Title-CmDjQp2A.js";import"./Card-Wzt7cuQS.js";import"./Text-BJo3S-pF.js";import"./Tag-COd4sSGV.js";import"./ExpandablePanel-CjeUeklq.js";import"./useAnimatedHeightBetween-CK2p0m2B.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-Cb-73ZXD.js";import"./Expander-1p3Q3BjV.js";import"./ChevronDownIcon-CKVAA701.js";import"./Icon-CFMdOGcE.js";import"./ChevronUpIcon-CwIKIDgX.js";import"./ListItem-VmgiIl7Q.js";import"./Label-DhavlO07.js";import"./SupportLabel-iWvEE57L.js";import"./SuccessIcon-Ce0_NID3.js";import"./WarningIcon-rN1SNov7.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
