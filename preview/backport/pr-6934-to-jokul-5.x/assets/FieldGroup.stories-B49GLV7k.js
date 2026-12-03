import{r as p,j as i}from"./iframe-31OvqFzp.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-hO5zHo7H.js";import{CheckboxStory as c}from"./Checkbox.stories-Bq0vkKSt.js";import d from"./Help.stories-CRnbmX5A.js";import k from"./RadioButton.stories-qcHnV8jA.js";import{RadioPanel as u}from"./RadioPanel.stories-BkVpHmSg.js";import{F as g}from"./FieldGroup-_6KVXkgo.js";import{C as h}from"./Checkbox-IDWZRxfg.js";import{R as b}from"./RadioPanel-Cy02u3DK.js";import{H as x}from"./Help-X3s1iFeF.js";import{R as C}from"./RadioButton-Bjd45Hef.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BN7fTWYk.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-CwlTCo0y.js";import"./SlotComponent-cDpeF1Mr.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CFF0zD0R.js";import"./usePreviousValue-D9PWvBw2.js";import"./Loader-DjzyIQe5.js";import"./useDelayedRender-DiK6WDj6.js";import"./useId-DgiFCCg5.js";import"./Label-DSh5ZCAA.js";import"./SupportLabel-ClDq7hZH.js";import"./SuccessIcon-CflrVzNn.js";import"./Icon-BKqb2aXa.js";import"./WarningIcon-BdG-kS7A.js";import"./Text-CXpC3kgY.js";import"./BaseRadioButton.stories-CJmMjT4y.js";import"./BaseRadioButton-CMLv7fir.js";import"./Title-DphJlpRP.js";import"./Card-DS3jBoh6.js";import"./Tag-Dc9pcWTK.js";import"./ExpandablePanel-ClbOXOvp.js";import"./useAnimatedHeightBetween-CbppLfBX.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-QPTxcUl3.js";import"./Expander-C1gOK5aZ.js";import"./ChevronDownIcon-BnDT67Xl.js";import"./ChevronUpIcon-CvLZ_0HM.js";import"./ListItem-D4CLCnQ-.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
