import{r as p,j as i}from"./iframe-BT_wXCuS.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-mV5M-K-W.js";import{CheckboxStory as c}from"./Checkbox.stories-C7y3e0WT.js";import d from"./Help.stories-Bswg-V48.js";import k from"./RadioButton.stories-DHOvAyqQ.js";import{RadioPanel as u}from"./RadioPanel.stories-AjqfMBTV.js";import{F as g}from"./FieldGroup--5OOZ9BZ.js";import{C as h}from"./Checkbox-BPS495DV.js";import{R as b}from"./RadioPanel-BQdb3du9.js";import{H as x}from"./Help-BHdq2Qhh.js";import{R as C}from"./RadioButton-DGIwNL1E.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-dfNtSb1g.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-DrVeh84R.js";import"./SlotComponent-DP_v8VbF.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-B_sn51Pr.js";import"./usePreviousValue-eE08aKmL.js";import"./Loader-Bn5Sw9Bl.js";import"./useDelayedRender-CGbTiZMs.js";import"./useId-BCj8OWu0.js";import"./Label-Bed2JKrZ.js";import"./SupportLabel-BTfajOu0.js";import"./SuccessIcon-CX7DnWPl.js";import"./Icon-D5k1uNmG.js";import"./WarningIcon-CHXBusWD.js";import"./Text-CkdSWSgZ.js";import"./BaseRadioButton.stories-CD6WE02X.js";import"./BaseRadioButton-C2sETiwg.js";import"./Title-BPZtfEKH.js";import"./Card-TSKgyNCM.js";import"./Tag-BCZAnUXQ.js";import"./ExpandablePanel-GltKbe3T.js";import"./useAnimatedHeightBetween-CMm-GXAh.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-CRyCM27B.js";import"./Expander-D99OG6Yy.js";import"./ChevronDownIcon-Cuongbum.js";import"./ChevronUpIcon-8GeJBTSD.js";import"./ListItem-Cx_T5nf3.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
