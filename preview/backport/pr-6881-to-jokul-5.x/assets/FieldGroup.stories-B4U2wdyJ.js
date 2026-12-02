import{r as p,j as i}from"./iframe-CPgDex91.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CFRxBqkb.js";import{CheckboxStory as c}from"./Checkbox.stories-B21_aH1_.js";import d from"./Help.stories-DCAScuQv.js";import k from"./RadioButton.stories-BaVcvX-D.js";import{RadioPanel as u}from"./RadioPanel.stories-B47sD0_D.js";import{F as g}from"./FieldGroup-B_eaucsD.js";import{C as h}from"./Checkbox-CmBXzZbl.js";import{R as b}from"./RadioPanel-CY89CUde.js";import{H as x}from"./Help-CS4xQ5G0.js";import{R as C}from"./RadioButton-DXYB_Qq7.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-B6V-mGlB.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-C8LlolTM.js";import"./SlotComponent-CgT_XS5a.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CK6-9OWN.js";import"./usePreviousValue-DH_jgeCV.js";import"./Loader-CgmYLa4c.js";import"./useDelayedRender-BTh3OzGC.js";import"./useId-BA9inb4B.js";import"./Label-DGTgTy_Z.js";import"./SupportLabel-m_WPDmH7.js";import"./SuccessIcon-D15uDMLK.js";import"./Icon-DzQuRpX0.js";import"./WarningIcon-C-TyQsYe.js";import"./Text-JbJ3dnb5.js";import"./BaseRadioButton.stories-BJxfLrAr.js";import"./BaseRadioButton-BIg69BUy.js";import"./Title-BzUh275P.js";import"./Card-tzHwXrjn.js";import"./Tag-CtpMIjQw.js";import"./ExpandablePanel-KGKBOeAr.js";import"./useAnimatedHeightBetween-ITGyPc2y.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-hm4aPMgA.js";import"./Expander-BTffNvKx.js";import"./ChevronDownIcon-D4438WkF.js";import"./ChevronUpIcon-CgVofu5M.js";import"./ListItem-DvLnhwUA.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
