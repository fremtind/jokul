import{r as p,j as i}from"./iframe-CaNcmGP_.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CNaE4TKp.js";import{CheckboxStory as c}from"./Checkbox.stories-_ZyGBwqn.js";import d from"./Help.stories-CKOPzo26.js";import k from"./RadioButton.stories-CWR3jXEr.js";import{RadioPanel as u}from"./RadioPanel.stories-DsfIcMth.js";import{F as g}from"./FieldGroup-DaTpLPjp.js";import{C as h}from"./Checkbox-C3_lj9MH.js";import{R as b}from"./RadioPanel-24xBAsl8.js";import{H as x}from"./Help-ndmuWbty.js";import{R as C}from"./RadioButton-CCDh2qHT.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-HvWu10n2.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-B8rHhg2k.js";import"./SlotComponent-BaAunOJj.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-003MP7PX.js";import"./usePreviousValue-DMr3bLY_.js";import"./Loader-Z53JYpFB.js";import"./useDelayedRender-BWNYVeKi.js";import"./BaseRadioButton.stories-ZsNJ2JBL.js";import"./BaseRadioButton-D49eHpax.js";import"./useId-CxwfYnXv.js";import"./Title-DfS6Nn2u.js";import"./Card-2ki_ea14.js";import"./Text-DtBSUT5o.js";import"./Tag-SHrRuCr5.js";import"./ExpandablePanel-ionawzde.js";import"./useAnimatedHeightBetween-DlqHyTI7.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-Bp0kSSSF.js";import"./Expander-CkMBWJtr.js";import"./ChevronDownIcon-Bg7HU8Uu.js";import"./Icon-BNK40b-9.js";import"./ChevronUpIcon-tdDhAxOZ.js";import"./ListItem-KyE0LOE3.js";import"./Label-tMtqHl4O.js";import"./SupportLabel-C0HB51jZ.js";import"./SuccessIcon-C0WzlfYD.js";import"./WarningIcon-4FU78tWh.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
