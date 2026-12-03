import{r as p,j as i}from"./iframe-CWjuvYu_.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CgGGhMZ2.js";import{CheckboxStory as c}from"./Checkbox.stories-vzjGIPas.js";import d from"./Help.stories-BcwHnj6s.js";import k from"./RadioButton.stories-BJxuKQRQ.js";import{RadioPanel as u}from"./RadioPanel.stories-CGJh9K8x.js";import{F as g}from"./FieldGroup-DYrSXCe6.js";import{C as h}from"./Checkbox-B72GopOa.js";import{R as b}from"./RadioPanel-DWfegnw2.js";import{H as x}from"./Help-DxGPp38l.js";import{R as C}from"./RadioButton-BE9ZZN6L.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CpOzYBXN.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-iSpocoBx.js";import"./SlotComponent-DBMXB8Qj.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Dteiup8X.js";import"./usePreviousValue-C7CM1Y6k.js";import"./Loader-B2G0Ek9g.js";import"./useDelayedRender-BLOgjusO.js";import"./useId-BKKmTIfX.js";import"./Label-1FokIROJ.js";import"./SupportLabel-CwK__MqM.js";import"./SuccessIcon-CCGk3jo_.js";import"./Icon-QuiweyOB.js";import"./WarningIcon-BEwsA9G-.js";import"./Text-C0alwyzN.js";import"./BaseRadioButton.stories-B2yIIlYK.js";import"./BaseRadioButton-Dn__Vas2.js";import"./Title-hDZCtaYu.js";import"./Card-Nc0JH135.js";import"./Tag-Cy-B9giI.js";import"./ExpandablePanel-2fxDjZp_.js";import"./useAnimatedHeightBetween-DPKBp9G4.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-DTukx4CF.js";import"./Expander-BCbt1gxM.js";import"./ChevronDownIcon-LEzxdzjT.js";import"./ChevronUpIcon-Ce97msFg.js";import"./ListItem-BNrACMgW.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
