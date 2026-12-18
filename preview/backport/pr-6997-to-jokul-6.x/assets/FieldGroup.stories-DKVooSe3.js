import{r as p,j as i}from"./iframe-DetT1M4y.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CfGp5p1W.js";import{CheckboxStory as c}from"./Checkbox.stories-UVmGDcO2.js";import d from"./Help.stories-LNfWRXC9.js";import k from"./RadioButton.stories-DFm-IZCP.js";import{RadioPanel as u}from"./RadioPanel.stories-D94bpfps.js";import{F as g}from"./FieldGroup-BYwXs_uc.js";import{C as h}from"./Checkbox-DoOvuVNS.js";import{R as b}from"./RadioPanel-D5xCHLFV.js";import{H as x}from"./Help-CI7R_G5K.js";import{R as C}from"./RadioButton-CBfNuOew.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CsejqCIu.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-Djx8LDYK.js";import"./SlotComponent-Clxngg0a.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-MjHrWyw7.js";import"./usePreviousValue-CeHFn0k9.js";import"./Loader-DHOLmEYH.js";import"./useDelayedRender-DiuauKSZ.js";import"./useId-DYDivEt4.js";import"./Label-B0U_ZDoX.js";import"./SupportLabel-Cnt77w2l.js";import"./SuccessIcon-CotSSmBu.js";import"./Icon-C3bueeE-.js";import"./WarningIcon-B4A4N1uS.js";import"./Text-D_cRoQQk.js";import"./BaseRadioButton.stories-DxP6hqo9.js";import"./BaseRadioButton-CUZZ7MSA.js";import"./Title-9l-k_111.js";import"./Card-B2YZknZD.js";import"./Tag-B9idJFZV.js";import"./ExpandablePanel-pHfjtChq.js";import"./useAnimatedHeightBetween-vwzn4zxA.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DTif9HwO.js";import"./Expander-CAT-Kv3p.js";import"./ChevronDownIcon-BnDoxZn0.js";import"./ChevronUpIcon-C9S6ISfF.js";import"./ListItem-Dh3VaKeN.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
