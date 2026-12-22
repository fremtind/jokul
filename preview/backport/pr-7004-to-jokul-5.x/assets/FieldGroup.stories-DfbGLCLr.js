import{r as p,j as i}from"./iframe--FbsG75c.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-Bat5lUlx.js";import{CheckboxStory as c}from"./Checkbox.stories-DJp6wew2.js";import d from"./Help.stories-C0etTAIH.js";import k from"./RadioButton.stories-DrgnZwe2.js";import{RadioPanel as u}from"./RadioPanel.stories-jg7t1-Z1.js";import{F as g}from"./FieldGroup-Brw1B4qT.js";import{C as h}from"./Checkbox-B0lRcXjQ.js";import{R as b}from"./RadioPanel-osA_P1pD.js";import{H as x}from"./Help-Dounmllg.js";import{R as C}from"./RadioButton-DZBgGQhF.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BIWuKAry.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-iW5DQisw.js";import"./SlotComponent-CaxFvoMz.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Cn0auA0N.js";import"./usePreviousValue-UZaU_N62.js";import"./Loader-Cl4_xDsC.js";import"./useDelayedRender-w4wnAuQw.js";import"./useId-DnUPePd4.js";import"./Label-DGzzvEpl.js";import"./SupportLabel-BMwCY1dE.js";import"./SuccessIcon-BU_cnwgZ.js";import"./Icon-BKUbDm3J.js";import"./WarningIcon-Bq6GqPe7.js";import"./Text-BHz5Gce9.js";import"./BaseRadioButton.stories-BKvnb-Ki.js";import"./BaseRadioButton-DRj0H4qL.js";import"./Title-DFKYqSDA.js";import"./Card-BExsms6E.js";import"./Tag-Cv4yEfiG.js";import"./ExpandablePanel-DW4yE7u2.js";import"./useAnimatedHeightBetween-DEOxVPVB.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-Ce730_n1.js";import"./Expander-OqLbAhzu.js";import"./ChevronDownIcon-BZ6ov2pY.js";import"./ChevronUpIcon-DPtltT1r.js";import"./ListItem-IjIgcxL3.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
