import{r as p,j as i}from"./iframe-CK0CHEar.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-DnNFERcb.js";import{CheckboxStory as c}from"./Checkbox.stories-DCJn0zef.js";import d from"./Help.stories-qit6y84V.js";import k from"./RadioButton.stories-EEw-Cepo.js";import{RadioPanel as u}from"./RadioPanel.stories-BUQ_3Gmw.js";import{F as g}from"./FieldGroup-By6Qct6H.js";import{C as h}from"./Checkbox-B_ukbe6A.js";import{R as b}from"./RadioPanel-bovY7Euc.js";import{H as x}from"./Help-BZFJ_9cJ.js";import{R as C}from"./RadioButton-CRrlo0KY.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BttOB2uv.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-Cih7SfcD.js";import"./SlotComponent-BMBVajSV.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Cl39Y1ta.js";import"./usePreviousValue-pYQYxH9b.js";import"./Loader-CtGaNyho.js";import"./useDelayedRender-BwyogARi.js";import"./useId-BgzidLec.js";import"./Label-DsbvvnLl.js";import"./SupportLabel-ChbG8YIP.js";import"./SuccessIcon-BhFu3yhV.js";import"./Icon-F9cqmpcD.js";import"./WarningIcon-UXPGXrhO.js";import"./Text-CSuExj9E.js";import"./BaseRadioButton.stories-DypAlkPn.js";import"./BaseRadioButton-CqXn8ph9.js";import"./Title-VCPtJTp_.js";import"./Card-f0lXZji4.js";import"./Tag-DTaIZbY7.js";import"./ExpandablePanel-DdTk8cqz.js";import"./useAnimatedHeightBetween-ps-s2SIC.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-C3bYng6_.js";import"./Expander-DIlKRPkW.js";import"./ChevronDownIcon-D2iBmGZl.js";import"./ChevronUpIcon-CaJRmheK.js";import"./ListItem-BWUzlV5r.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
