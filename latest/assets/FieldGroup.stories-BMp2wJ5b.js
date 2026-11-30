import{r as p,j as i}from"./iframe-0Dt131t_.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CWJ4Huoq.js";import{CheckboxStory as c}from"./Checkbox.stories-BzntbrhY.js";import d from"./Help.stories-CXHB-gVS.js";import k from"./RadioButton.stories-BsfKnqil.js";import{RadioPanel as u}from"./RadioPanel.stories-DfqO2iTu.js";import{F as g}from"./FieldGroup-nrIXldd1.js";import{C as h}from"./Checkbox-CT7lcx6N.js";import{R as b}from"./RadioPanel-DkZOJfcu.js";import{H as x}from"./Help-DWCJ8Xsf.js";import{R as C}from"./RadioButton-CHliGeS8.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DHwfYmOZ.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-CXINK4bm.js";import"./SlotComponent-CwKcZ5sg.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BQa2itpo.js";import"./usePreviousValue-8sRLJec7.js";import"./Loader-Dxmdk-JS.js";import"./useDelayedRender-Cd7_l-nq.js";import"./useId-B2sXFe8C.js";import"./Label-B-757Thd.js";import"./SupportLabel-BaAMOVgh.js";import"./SuccessIcon-irljZOEF.js";import"./Icon-CQVyI2q_.js";import"./WarningIcon-DGdNHZ_m.js";import"./BaseRadioButton.stories-BBHbHtfD.js";import"./BaseRadioButton-DLbUki8Z.js";import"./Title-DkfOZ_mX.js";import"./Card-DJ0vNm80.js";import"./Text-C4pe6Rxj.js";import"./Tag-Dwqx8gQn.js";import"./ExpandablePanel-P1dIT843.js";import"./useAnimatedHeightBetween-hRqE0AqY.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-BCaOV-7z.js";import"./Expander-D2d9OM_J.js";import"./ChevronUpIcon-CWuvLmms.js";import"./ListItem-Drl2qw0t.js";const ie={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},se=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
