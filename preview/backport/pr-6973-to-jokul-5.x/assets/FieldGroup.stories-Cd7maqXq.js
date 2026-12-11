import{r as p,j as i}from"./iframe-BYK9gJGB.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-aWxpfnZ4.js";import{CheckboxStory as c}from"./Checkbox.stories-kyCcOLeM.js";import d from"./Help.stories-BUTSYV8B.js";import k from"./RadioButton.stories-CkQOdqxM.js";import{RadioPanel as u}from"./RadioPanel.stories-DSC8Zv3W.js";import{F as g}from"./FieldGroup-B4gypsnN.js";import{C as h}from"./Checkbox-CfSNUnqs.js";import{R as b}from"./RadioPanel-DY8K4LUw.js";import{H as x}from"./Help-CiKK3056.js";import{R as C}from"./RadioButton-YA7EVHzu.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CIFdRAWi.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-5PDrBfbw.js";import"./SlotComponent-DcMOIRXq.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Txeuxz64.js";import"./usePreviousValue-CITpEJ4R.js";import"./Loader-C1YhcqEK.js";import"./useDelayedRender-D4FVzJxK.js";import"./useId-UGozLP02.js";import"./Label-C2eR4gcx.js";import"./SupportLabel-CHpsdQyk.js";import"./SuccessIcon-CsPn15ft.js";import"./Icon-2G_dah42.js";import"./WarningIcon-CwplLo7H.js";import"./Text-DYhmuNqo.js";import"./BaseRadioButton.stories-Dk8FP_2J.js";import"./BaseRadioButton-Cp4nCDoN.js";import"./Title-CIErkgDH.js";import"./Card-BM_0qldA.js";import"./Tag-B9CqDjau.js";import"./ExpandablePanel-CK8sWKaN.js";import"./useAnimatedHeightBetween-CQgSs_xi.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-Dylyu5dI.js";import"./Expander-Ca8Yn8gU.js";import"./ChevronDownIcon-CNY_4sRj.js";import"./ChevronUpIcon-DF0wabI4.js";import"./ListItem-CIEtKBaC.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
