import{r as p,j as i}from"./iframe-CT76EJm3.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-Df-LGGly.js";import{CheckboxStory as c}from"./Checkbox.stories-DX8wZdjE.js";import d from"./Help.stories-CG9Kp1F9.js";import k from"./RadioButton.stories-B9tMdrM5.js";import{RadioPanel as u}from"./RadioPanel.stories-Bg0duHXL.js";import{F as g}from"./FieldGroup-D6lLfWqv.js";import{C as h}from"./Checkbox-XYkNDpWE.js";import{R as b}from"./RadioPanel-doA4xNAc.js";import{H as x}from"./Help-DZUjfSwV.js";import{R as C}from"./RadioButton-By0lrVuz.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CHFeZ4Cr.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-D1ECBgLH.js";import"./SlotComponent-91FwPWQv.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DwGCYbRr.js";import"./usePreviousValue-BSco5T3W.js";import"./Loader-CXa3Sd9B.js";import"./useDelayedRender-DFdO2GAP.js";import"./useId-C-Fne_bj.js";import"./Label-DruhzI6N.js";import"./SupportLabel-e7JSxan3.js";import"./SuccessIcon-DLxubrAe.js";import"./Icon-IGRC_J76.js";import"./WarningIcon-BDjnGxAI.js";import"./Text-D1QOF8m5.js";import"./BaseRadioButton.stories-J7U24fhM.js";import"./BaseRadioButton-DwoEiCui.js";import"./Title-BrhpLR2E.js";import"./Card-BOgyUhwW.js";import"./Tag-CkF_adva.js";import"./ExpandablePanel-C-MZN21X.js";import"./useAnimatedHeightBetween-ByCyVwlc.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-BCuzBg7m.js";import"./Expander-D_7d5g0c.js";import"./ChevronDownIcon-BYLRyTCK.js";import"./ChevronUpIcon-B7F-5of9.js";import"./ListItem-Dhy5G10i.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
