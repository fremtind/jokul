import{r as p,j as i}from"./iframe-BjumUqhd.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-Cc3XQ3I5.js";import{CheckboxStory as c}from"./Checkbox.stories-DnT0r-VV.js";import d from"./Help.stories-ByAmbTyP.js";import k from"./RadioButton.stories-B9eZHoHm.js";import{RadioPanel as u}from"./RadioPanel.stories-292Wq-Ak.js";import{F as g}from"./FieldGroup-C0FsDJuk.js";import{C as h}from"./Checkbox-CiI5xVHx.js";import{R as b}from"./RadioPanel-CnbkqhYM.js";import{H as x}from"./Help-LVLEoSvW.js";import{R as C}from"./RadioButton-D5VXcg-T.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-B_p2regA.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-CY23BRBO.js";import"./SlotComponent-BCQY46W_.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BJDSqsQ_.js";import"./usePreviousValue-CV9deG11.js";import"./Loader-DI20f-MF.js";import"./useDelayedRender-WlNiToNj.js";import"./useId-DG5WFFgU.js";import"./Label-C1PHTV_u.js";import"./SupportLabel-lH5UmopY.js";import"./SuccessIcon-BY4okcNV.js";import"./Icon-DDC0FCcf.js";import"./WarningIcon-Xu7p1RTP.js";import"./Text-Dmpdyg58.js";import"./BaseRadioButton.stories-CxER2I6i.js";import"./BaseRadioButton-CVRSQ6cb.js";import"./Title-DAPqhVJR.js";import"./Card-DAu9RYUT.js";import"./Tag-DATOXvUm.js";import"./ExpandablePanel-C227fOiE.js";import"./useAnimatedHeightBetween-Draitoyb.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-CH4QbTq0.js";import"./Expander-CSmpkUMs.js";import"./ChevronDownIcon-DNu18W27.js";import"./ChevronUpIcon-r48YkLZ0.js";import"./ListItem-Dg6vwEF_.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
