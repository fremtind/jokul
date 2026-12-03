import{r as p,j as i}from"./iframe-DJ0OvmZd.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-DPlMP-5U.js";import{CheckboxStory as c}from"./Checkbox.stories-BCMNtui-.js";import d from"./Help.stories-BV0HdHWI.js";import k from"./RadioButton.stories-D83y3vnn.js";import{RadioPanel as u}from"./RadioPanel.stories-BRIdJHLD.js";import{F as g}from"./FieldGroup-fJerzLRj.js";import{C as h}from"./Checkbox-DMknoxuK.js";import{R as b}from"./RadioPanel-BLheNXF6.js";import{H as x}from"./Help-W_4cXpBe.js";import{R as C}from"./RadioButton-CFU68Y3z.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-SqF9rcDG.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-CGoOjanV.js";import"./SlotComponent-2BbVWyfu.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DGIzuxnU.js";import"./usePreviousValue-DGnGuKpJ.js";import"./Loader-nv4WO9Pf.js";import"./useDelayedRender-CBgBSyRp.js";import"./useId-D59b613E.js";import"./Label-BcTWsTQs.js";import"./SupportLabel-BUtyjLYi.js";import"./SuccessIcon-C5_VnAoy.js";import"./Icon-qLRdjkzi.js";import"./WarningIcon-DwFu97YR.js";import"./Text-Dn9qY6am.js";import"./BaseRadioButton.stories-De1j4fke.js";import"./BaseRadioButton-MjbwSkjH.js";import"./Title-B4FbLxFm.js";import"./Card-Co53Lfd8.js";import"./Tag-oz82gk7e.js";import"./ExpandablePanel-DA9z0HUX.js";import"./useAnimatedHeightBetween-CgYfl726.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-B2jV1Nhs.js";import"./Expander-BzzKqdaS.js";import"./ChevronDownIcon-B-_ugrmh.js";import"./ChevronUpIcon-DeecyfIF.js";import"./ListItem-Bt0j3Pqm.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
