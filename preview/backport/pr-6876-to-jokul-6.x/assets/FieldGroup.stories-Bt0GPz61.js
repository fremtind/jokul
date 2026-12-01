import{r as p,j as i}from"./iframe-CQ8mNZdj.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-Cj0lShI6.js";import{CheckboxStory as c}from"./Checkbox.stories-DXZ0nhT_.js";import d from"./Help.stories-C9lcx4N4.js";import k from"./RadioButton.stories-CHVX2nL-.js";import{RadioPanel as u}from"./RadioPanel.stories-eTc3SEIB.js";import{F as g}from"./FieldGroup-CM-6pqxd.js";import{C as h}from"./Checkbox-DJGqDkMQ.js";import{R as b}from"./RadioPanel-FjyQOoOj.js";import{H as x}from"./Help-Ch-xRf7H.js";import{R as C}from"./RadioButton-CX7Ax9it.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DH3Hz6Cu.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-CEeLDk19.js";import"./SlotComponent-D3JHJGhD.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-u7oO1ZJV.js";import"./usePreviousValue-wSLHRYff.js";import"./Loader-DYq2QUyl.js";import"./useDelayedRender-HfBlOI5u.js";import"./useId-kSJpNhuj.js";import"./Label-BqAtGwqV.js";import"./SupportLabel-C4C98CLC.js";import"./SuccessIcon-BhuxBAxh.js";import"./Icon-PVAZUlce.js";import"./WarningIcon-D7EFw5GT.js";import"./BaseRadioButton.stories-BSHvZGKh.js";import"./BaseRadioButton-Dr8UzJtB.js";import"./Title-D_BDoteZ.js";import"./Card-Lym_3gtO.js";import"./Text-CvJ4RUMR.js";import"./Tag-CtQ3Ypcb.js";import"./ExpandablePanel-Dv7LjCaS.js";import"./useAnimatedHeightBetween-D2exDeDF.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CPy5279k.js";import"./Expander-hu5s7TiZ.js";import"./ChevronUpIcon-CmtrMLSL.js";import"./ListItem-ClZ0tiQn.js";const ie={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},se=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
