import{r as p,j as i}from"./iframe-CDFSF8tO.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-JM_Oj0IH.js";import{CheckboxStory as c}from"./Checkbox.stories-K6535krp.js";import d from"./Help.stories-CbAlbA6W.js";import k from"./RadioButton.stories-CpDbkQ12.js";import{RadioPanel as u}from"./RadioPanel.stories-DhEG_NAt.js";import{F as g}from"./FieldGroup-CpFTwahu.js";import{C as h}from"./Checkbox-DOMRM7Q2.js";import{R as b}from"./RadioPanel-sVQ1EiTG.js";import{H as x}from"./Help-DYpYDFAS.js";import{R as C}from"./RadioButton-PRZKg9bT.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-yKxrBYQ3.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-DqlfXdWs.js";import"./SlotComponent-4fSxQ_Gv.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DIuVNuEv.js";import"./usePreviousValue-HDW0Aa-a.js";import"./Loader-K9P5cNam.js";import"./useDelayedRender-CApfOY1E.js";import"./BaseRadioButton.stories-CBJHo_3W.js";import"./BaseRadioButton-DVk74UWv.js";import"./useId-D9C1TpEN.js";import"./Title-Dvu6Q7W7.js";import"./Card-CHKl5RgF.js";import"./Text-BkZv1McJ.js";import"./Tag-C82AFTp0.js";import"./ExpandablePanel-C6Sn33Ia.js";import"./useAnimatedHeightBetween-DyuUlnt4.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-BNr3kcnZ.js";import"./Expander-z8Y2X-KC.js";import"./ChevronDownIcon-Dw51YL3g.js";import"./Icon-DB06VpZO.js";import"./ChevronUpIcon-Cg5NVDgH.js";import"./ListItem-B35DmJtt.js";import"./Label-Br6KS-m5.js";import"./SupportLabel-BzxlHw0b.js";import"./SuccessIcon-BWdOI5OO.js";import"./WarningIcon-CGpq7fi4.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
