import{r as p,j as i}from"./iframe-Cbnhm2Yx.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CrM6UOLc.js";import{CheckboxStory as c}from"./Checkbox.stories-DJchAF5j.js";import d from"./Help.stories-CKmWpnxB.js";import k from"./RadioButton.stories-ZAhBf52X.js";import{RadioPanel as u}from"./RadioPanel.stories-BWXpAfFD.js";import{F as g}from"./FieldGroup-C5uh9NKG.js";import{C as h}from"./Checkbox-Cf86n9rG.js";import{R as b}from"./RadioPanel-TsgrzYkv.js";import{H as x}from"./Help-CWBOgNCo.js";import{R as C}from"./RadioButton-CrG70uNW.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-B9h4L5o4.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-jTOgdPbm.js";import"./SlotComponent-Ci3Fju84.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-58NI2XSV.js";import"./usePreviousValue-BCv7TjVs.js";import"./Loader-Awv4RFPw.js";import"./useDelayedRender-DctBYbkz.js";import"./useId-Wxp56aHr.js";import"./Label-BLJ2tAY7.js";import"./SupportLabel-Ctzhk1sD.js";import"./SuccessIcon-BOq2Lkir.js";import"./Icon-CN2Jj3o6.js";import"./WarningIcon-BRuiyUvT.js";import"./Text-_mBvIMI6.js";import"./BaseRadioButton.stories-CJiUO31X.js";import"./BaseRadioButton-CCg6TdId.js";import"./Title-DL7V0Rk1.js";import"./Card-DcAV6ATt.js";import"./Tag-DONhfTE7.js";import"./ExpandablePanel-DpIUdMcA.js";import"./useAnimatedHeightBetween-BcHTE-_m.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-CyQlxkUM.js";import"./Expander-DvfbCY1H.js";import"./ChevronDownIcon-CrTSNZD8.js";import"./ChevronUpIcon-Qn6uB09t.js";import"./ListItem-Dqmf0aar.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
