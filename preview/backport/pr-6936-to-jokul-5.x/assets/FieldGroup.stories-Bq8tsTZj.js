import{r as p,j as i}from"./iframe-CPMIsZN7.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-BZ5qjWT3.js";import{CheckboxStory as c}from"./Checkbox.stories-ClfoDgWG.js";import d from"./Help.stories-4poGJS2J.js";import k from"./RadioButton.stories-DVAdApyX.js";import{RadioPanel as u}from"./RadioPanel.stories-BugbGueF.js";import{F as g}from"./FieldGroup-BVr4E88j.js";import{C as h}from"./Checkbox-DT1t8z1a.js";import{R as b}from"./RadioPanel-BmK7Q2mb.js";import{H as x}from"./Help-BHHMFYzr.js";import{R as C}from"./RadioButton-D6Aod6hV.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-EX3ni3KU.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-Dswei9CD.js";import"./SlotComponent-Dx8-PBgb.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-B2A5_Fx5.js";import"./usePreviousValue-DT42ilMG.js";import"./Loader-Dn_3ZRk4.js";import"./useDelayedRender-dzAAzuHM.js";import"./useId-CQUBxNX4.js";import"./Label-CFHCtrXU.js";import"./SupportLabel-tJ9NdExb.js";import"./SuccessIcon-C5uFTfJj.js";import"./Icon-9F-Qb-v8.js";import"./WarningIcon-DRTO1qnF.js";import"./Text-D9S0U6TZ.js";import"./BaseRadioButton.stories-YKrUAEKf.js";import"./BaseRadioButton-Dv_ojrOC.js";import"./Title-CuwzunVL.js";import"./Card-IfSSVf91.js";import"./Tag-Bl1ooTiJ.js";import"./ExpandablePanel-D3QiSXcQ.js";import"./useAnimatedHeightBetween-38fvl8CX.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-BDUTCKDz.js";import"./Expander--3j5oD8y.js";import"./ChevronDownIcon-DAy1u7bv.js";import"./ChevronUpIcon-BBU8sheZ.js";import"./ListItem-DyhmrIwP.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
