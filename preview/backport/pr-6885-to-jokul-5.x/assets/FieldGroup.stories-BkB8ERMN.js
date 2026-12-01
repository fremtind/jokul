import{r as p,j as i}from"./iframe-lwNWG129.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-C4i_op_U.js";import{CheckboxStory as c}from"./Checkbox.stories-DPAQ5g21.js";import d from"./Help.stories-DHA4lBen.js";import k from"./RadioButton.stories-C1uHCFD3.js";import{RadioPanel as u}from"./RadioPanel.stories-BlrkoWqv.js";import{F as g}from"./FieldGroup-BfaIs_Ph.js";import{C as h}from"./Checkbox-DiJOrn-6.js";import{R as b}from"./RadioPanel-B_Up98h9.js";import{H as x}from"./Help-BM4_2hob.js";import{R as C}from"./RadioButton-C3uVn94O.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-XlAyg-oA.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-DujO1WmH.js";import"./SlotComponent-jByFNRu0.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-D2R0qrvT.js";import"./usePreviousValue-Bz3F8RqH.js";import"./Loader-jTPy6Th-.js";import"./useDelayedRender-g3nBHmBp.js";import"./BaseRadioButton.stories-DgxhP0cw.js";import"./BaseRadioButton-BIlQCGHL.js";import"./useId-BR9LksTJ.js";import"./Title-DWrWpYN1.js";import"./Card-BNbKl0k6.js";import"./Text-B2jIArmS.js";import"./Tag-D25mnGeL.js";import"./ExpandablePanel-CMypXPY4.js";import"./useAnimatedHeightBetween-7fUIr4GX.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-BvnNpEeg.js";import"./Expander-BhApJXw0.js";import"./ChevronDownIcon-BN7LoyLy.js";import"./Icon-DhGJm5pD.js";import"./ChevronUpIcon-C9fwg6LC.js";import"./ListItem-CkhcZ3J5.js";import"./Label-DdCyBGW1.js";import"./SupportLabel-DhsZAyid.js";import"./SuccessIcon-DtNzQ1dJ.js";import"./WarningIcon-Bo4n_HlG.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
