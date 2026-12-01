import{r as p,j as i}from"./iframe-MKqwylDO.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-7hQYKXxj.js";import{CheckboxStory as c}from"./Checkbox.stories-Cu2eGsgA.js";import d from"./Help.stories-7KarhXgC.js";import k from"./RadioButton.stories-CXSGIeFc.js";import{RadioPanel as u}from"./RadioPanel.stories-B3rPmzbh.js";import{F as g}from"./FieldGroup-BzDUsKEQ.js";import{C as h}from"./Checkbox-B7R6xwa9.js";import{R as b}from"./RadioPanel-h3LbHpJ4.js";import{H as x}from"./Help-BopOb0bE.js";import{R as C}from"./RadioButton-BAhv6VoD.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-1K_Fv4tG.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-BAeqMqjQ.js";import"./SlotComponent-C3t8tht4.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BVOFr9ee.js";import"./usePreviousValue-DuiUSptV.js";import"./Loader-CNyd7HKj.js";import"./useDelayedRender-N9fXCzYk.js";import"./useId-DLEVgzHn.js";import"./Label-DCaxpTwP.js";import"./SupportLabel-B99ogqOE.js";import"./SuccessIcon-D8i_jeY4.js";import"./Icon-D8nyzt4W.js";import"./WarningIcon-CiR0WTv6.js";import"./BaseRadioButton.stories-RpiYNz5C.js";import"./BaseRadioButton-Bo6hqaWz.js";import"./Title-CTd8-8mc.js";import"./Card-Bjr3j0RE.js";import"./Text-Cby7GV-2.js";import"./Tag-CzSg7jBi.js";import"./ExpandablePanel-CVFsWzym.js";import"./useAnimatedHeightBetween-C0bmaaFn.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CrEgwCt9.js";import"./Expander-BvkRA3Tz.js";import"./ChevronUpIcon-Bt_uMM4A.js";import"./ListItem-OHWZ-cbU.js";const ie={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},se=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};export{r as FieldGroupCheckboxGroup,a as FieldGroupCheckboxPanelGroup,t as FieldGroupRadioPanelGroup,m as GroupWithTooltip,o as RadioGroup,se as __namedExportsOrder,ie as default};
