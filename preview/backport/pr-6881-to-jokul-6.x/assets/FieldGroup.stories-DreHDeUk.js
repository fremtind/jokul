import{r as p,j as i}from"./iframe-BQ6KDNRJ.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-r5h3PW3R.js";import{CheckboxStory as c}from"./Checkbox.stories-DOwn7Dct.js";import d from"./Help.stories-CNXd_6Ke.js";import k from"./RadioButton.stories-DqthArC5.js";import{RadioPanel as u}from"./RadioPanel.stories-B-z86dhA.js";import{F as g}from"./FieldGroup-DqettQW5.js";import{C as h}from"./Checkbox-BCjqL0bR.js";import{R as b}from"./RadioPanel-DFoFX_I7.js";import{H as x}from"./Help-DryYq66v.js";import{R as C}from"./RadioButton-Gox_8iYQ.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BhF8XfJX.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-DXoVeU9u.js";import"./SlotComponent-BfgTNt-b.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BZgO6cKD.js";import"./usePreviousValue-DJnW1Iov.js";import"./Loader-CJ4UAFXn.js";import"./useDelayedRender-lTMIsd6D.js";import"./useId-Dmk8dbE6.js";import"./Label-BaUNQJGM.js";import"./SupportLabel-CiUq959W.js";import"./SuccessIcon-DZR0w9v3.js";import"./Icon-C35bEpoF.js";import"./WarningIcon-C8y8KH00.js";import"./BaseRadioButton.stories-CYVu-utL.js";import"./BaseRadioButton-RrKdmqbJ.js";import"./Title-ptZgiXuq.js";import"./Card-Fe9lrGC8.js";import"./Text-BITL_LZH.js";import"./Tag-lE-oQIF0.js";import"./ExpandablePanel-DRCVIGoU.js";import"./useAnimatedHeightBetween-BOCEtO2c.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-J3GYxLb0.js";import"./Expander-B0-dPLb1.js";import"./ChevronUpIcon-BV6nE58_.js";import"./ListItem-BGvg2sOc.js";const ie={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},se=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
