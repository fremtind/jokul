import{r as p,j as i}from"./iframe-CnioN6hQ.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-BmKiQsQp.js";import{CheckboxStory as c}from"./Checkbox.stories-JmKgDWOU.js";import d from"./Help.stories-CotePsSR.js";import k from"./RadioButton.stories-CN392eRQ.js";import{RadioPanel as u}from"./RadioPanel.stories-T_cp_BKB.js";import{F as g}from"./FieldGroup-96_3fdQM.js";import{C as h}from"./Checkbox-DY-9chct.js";import{R as b}from"./RadioPanel-DQS1yKyG.js";import{H as x}from"./Help-CJlkfkis.js";import{R as C}from"./RadioButton-BUy6ZYvG.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CVxuYs-z.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-IeVde9YS.js";import"./SlotComponent-DojzhW41.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-ad1D88d2.js";import"./usePreviousValue-D3MdfTQJ.js";import"./Loader-D58UHKkW.js";import"./useDelayedRender-DZPyvwJ8.js";import"./useId-DnSAf7A2.js";import"./Label-Avngesbd.js";import"./SupportLabel-BkbBg_pV.js";import"./SuccessIcon-CEuMYGa0.js";import"./Icon-BVnCF1GF.js";import"./WarningIcon-Dj15axc1.js";import"./Text-kuJoR4b6.js";import"./BaseRadioButton.stories-CJqjwETf.js";import"./BaseRadioButton-a0kH5B6E.js";import"./Title-BTlNpMlb.js";import"./Card-BbnkG_QH.js";import"./Tag-Bi-_CfN6.js";import"./ExpandablePanel-DjVb7BW-.js";import"./useAnimatedHeightBetween-DUhB20b5.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-N-ClIOVg.js";import"./Expander-DQxXegq2.js";import"./ChevronDownIcon-D676cigj.js";import"./ChevronUpIcon-BVJcmgfy.js";import"./ListItem-Cq2BX_PF.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
