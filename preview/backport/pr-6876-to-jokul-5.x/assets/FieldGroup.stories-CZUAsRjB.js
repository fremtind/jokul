import{r as p,j as i}from"./iframe-B3bU689S.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CRsatknC.js";import{CheckboxStory as c}from"./Checkbox.stories-CUtTTkqB.js";import d from"./Help.stories-BpGVwXzn.js";import k from"./RadioButton.stories-DxS2-PZ5.js";import{RadioPanel as u}from"./RadioPanel.stories-CdP7CiQR.js";import{F as g}from"./FieldGroup-IwfzPXB3.js";import{C as h}from"./Checkbox-bfM4Lkup.js";import{R as b}from"./RadioPanel-DeS9Y9fk.js";import{H as x}from"./Help-C22uSU_F.js";import{R as C}from"./RadioButton-Ddj2McPr.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DxQYpWK4.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-ChOuG4F3.js";import"./SlotComponent-DvJVCSOe.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CTUNZCEA.js";import"./usePreviousValue-B3TwS6bL.js";import"./Loader-h09Dj8L4.js";import"./useDelayedRender-B0JI6aqq.js";import"./useId-CHlo3_9V.js";import"./Label-ZhMFzE6P.js";import"./SupportLabel-BG53QHz2.js";import"./SuccessIcon-wDq7CJyg.js";import"./Icon-DLS6ytpr.js";import"./WarningIcon-CU9x1cqK.js";import"./BaseRadioButton.stories-BKxU1ieF.js";import"./BaseRadioButton-BFl_gnoQ.js";import"./Title-Blbd44Ua.js";import"./Card-B72WAbNS.js";import"./Text-DUBr3fLX.js";import"./Tag-BDQUXxMV.js";import"./ExpandablePanel-DOq2vhvf.js";import"./useAnimatedHeightBetween-BniPmS3c.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-VcTqwYn9.js";import"./Expander-BkhuhjyC.js";import"./ChevronDownIcon-CDr2uFE0.js";import"./ChevronUpIcon-DKU_f1gW.js";import"./ListItem-CIVL8k7n.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
