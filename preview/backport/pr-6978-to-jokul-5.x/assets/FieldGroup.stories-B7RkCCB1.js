import{r as p,j as i}from"./iframe-DUIats6E.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-BvZpdJo0.js";import{CheckboxStory as c}from"./Checkbox.stories-BQOXEeA8.js";import d from"./Help.stories-Db0fXUQn.js";import k from"./RadioButton.stories-JiVMNhBR.js";import{RadioPanel as u}from"./RadioPanel.stories-BjqSZmRL.js";import{F as g}from"./FieldGroup-CBgtpubk.js";import{C as h}from"./Checkbox-CKYeGTsb.js";import{R as b}from"./RadioPanel-BVYL25j4.js";import{H as x}from"./Help-DRRNhfzl.js";import{R as C}from"./RadioButton-DMFvw9XA.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-v4LJ7kwo.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-BrLfms8i.js";import"./SlotComponent-8t-GMO1z.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-B8jPCUSU.js";import"./usePreviousValue-B3VmnnOb.js";import"./Loader-CZncwmA6.js";import"./useDelayedRender-DkBtVgJu.js";import"./useId-BFc44u2A.js";import"./Label-EvQly3rk.js";import"./SupportLabel-BaQPPUhk.js";import"./SuccessIcon-BydvSHQs.js";import"./Icon-DI4--_4n.js";import"./WarningIcon-Bl163kPa.js";import"./Text-CLxFu3js.js";import"./BaseRadioButton.stories-CEz5hALT.js";import"./BaseRadioButton-D_zGmr9v.js";import"./Title-nCU3RBP8.js";import"./Card-DyGzHU_Q.js";import"./Tag-BfgMo6mQ.js";import"./ExpandablePanel-DI3k6m1E.js";import"./useAnimatedHeightBetween-ClnZkph1.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-c8LbAOyc.js";import"./Expander-BQhER6Sb.js";import"./ChevronDownIcon-fuBTMJOP.js";import"./ChevronUpIcon-fL34yrAa.js";import"./ListItem-BhUCg_L1.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
