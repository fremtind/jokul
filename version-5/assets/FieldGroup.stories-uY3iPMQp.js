import{r as p,j as i}from"./iframe-uLzFCZY7.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CrE_ehBY.js";import{CheckboxStory as c}from"./Checkbox.stories-1R68Qgwx.js";import d from"./Help.stories-Cquk2MyG.js";import k from"./RadioButton.stories-C3cQecvr.js";import{RadioPanel as u}from"./RadioPanel.stories-ZhZVdg8n.js";import{F as g}from"./FieldGroup-BfMWpRD-.js";import{C as h}from"./Checkbox-BSR_ePRG.js";import{R as b}from"./RadioPanel-DDGboAGV.js";import{H as x}from"./Help-DFjjZvVI.js";import{R as C}from"./RadioButton-DUzz3vV2.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BN-DRRA-.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-b7JMRTj8.js";import"./SlotComponent-B_3Fo4TW.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BeIlQORx.js";import"./usePreviousValue-HLPY3jOQ.js";import"./Loader-DlIvM70c.js";import"./useDelayedRender-CVL1vEki.js";import"./BaseRadioButton.stories-w41BBBPc.js";import"./BaseRadioButton-BnXx7h3Y.js";import"./useId-BH8IzEtd.js";import"./Title-8faeW6z7.js";import"./Card-djRoem8Y.js";import"./Text-DA-ktKKK.js";import"./Tag-CrLQF9N1.js";import"./ExpandablePanel-Cuz3DoHO.js";import"./useAnimatedHeightBetween-CJfYE1Ja.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-DFXeaz4Z.js";import"./Expander-SXBGMzbe.js";import"./ChevronDownIcon-CvGp64v8.js";import"./Icon-0HWfsfz6.js";import"./ChevronUpIcon-DKZD48M4.js";import"./ListItem-v1K1ANp7.js";import"./Label-CZyHKhVJ.js";import"./SupportLabel-BVwLitRA.js";import"./SuccessIcon-BNXabrdI.js";import"./WarningIcon-DRYQVKLQ.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
