import{r as p,j as i}from"./iframe-BNUPRQjG.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-DX-Ol3ID.js";import{CheckboxStory as c}from"./Checkbox.stories-BUTCFhW8.js";import d from"./Help.stories-B4wYPCyQ.js";import k from"./RadioButton.stories-DTRCBNJ-.js";import{RadioPanel as u}from"./RadioPanel.stories-DxWAITam.js";import{F as g}from"./FieldGroup-DQyfF0o2.js";import{C as h}from"./Checkbox-W2-czyck.js";import{R as b}from"./RadioPanel-DTjtqw2x.js";import{H as x}from"./Help-CTklzNZG.js";import{R as C}from"./RadioButton-0U4dL_ne.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-Bzm8W3CU.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-DklCS6kl.js";import"./SlotComponent-B7tw5AVg.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CY3eaeUE.js";import"./usePreviousValue-DT3Uw_u3.js";import"./Loader-CejmV5Hx.js";import"./useDelayedRender-CPiP-VpO.js";import"./useId-nyjHVTRV.js";import"./Label-Ch4DrOmK.js";import"./SupportLabel-CgIMCDzZ.js";import"./SuccessIcon-CroPmGUG.js";import"./Icon-D5G2Henc.js";import"./WarningIcon-CkYGR62A.js";import"./Text-CrZ3a0d4.js";import"./BaseRadioButton.stories-DRpqINI8.js";import"./BaseRadioButton-BUBCD5IZ.js";import"./Title-SBB52-Za.js";import"./Card-CQW6Muwj.js";import"./Tag-BZMRryFu.js";import"./ExpandablePanel-RwZaWTUK.js";import"./useAnimatedHeightBetween-DJ-NSEaA.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-tnhxOTCW.js";import"./Expander-DX3Pne_i.js";import"./ChevronDownIcon-C-8rLI7q.js";import"./ChevronUpIcon-kMf1XDpi.js";import"./ListItem-CCCak6_8.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
