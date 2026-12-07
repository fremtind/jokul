import{r as p,j as i}from"./iframe-BqQskaEK.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-DGSIM3qS.js";import{CheckboxStory as c}from"./Checkbox.stories-CDNGXaa8.js";import d from"./Help.stories-Cy3OaAtA.js";import k from"./RadioButton.stories-Cw2c9NfC.js";import{RadioPanel as u}from"./RadioPanel.stories-CUNXiq83.js";import{F as g}from"./FieldGroup-1DRLnr87.js";import{C as h}from"./Checkbox-Bbj08wyr.js";import{R as b}from"./RadioPanel-rk28THsX.js";import{H as x}from"./Help-Cy503_vp.js";import{R as C}from"./RadioButton-CpaTSJ9_.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BKGIULFl.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-Duez_N2d.js";import"./SlotComponent-fQVh_xoS.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-D-riAKuc.js";import"./usePreviousValue-C2NZ6o4x.js";import"./Loader-BnmISm0m.js";import"./useDelayedRender-tSJRea8O.js";import"./useId-DNrYPRqn.js";import"./Label-B3Zy5ISl.js";import"./SupportLabel-CRX_QeA8.js";import"./SuccessIcon-iG-ilsgR.js";import"./Icon-BJNSd3c0.js";import"./WarningIcon-CRc7jtvh.js";import"./Text-BNHd9N09.js";import"./BaseRadioButton.stories-DG_-uKBU.js";import"./BaseRadioButton-BLVeMNLn.js";import"./Title-BtWoaLul.js";import"./Card-C4s1xpmV.js";import"./Tag-BY7xXVmt.js";import"./ExpandablePanel-BUJ1qYhi.js";import"./useAnimatedHeightBetween-C_oR0YJk.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-HK0thoG7.js";import"./Expander-CVzQVbe0.js";import"./ChevronDownIcon-CqTc_pQ9.js";import"./ChevronUpIcon-CBzmuvQ0.js";import"./ListItem-BkOdXnRu.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
