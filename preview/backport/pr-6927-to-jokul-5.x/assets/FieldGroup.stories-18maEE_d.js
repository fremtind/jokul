import{r as p,j as i}from"./iframe-CZhs_JaJ.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-BDjaY9-5.js";import{CheckboxStory as c}from"./Checkbox.stories-B7J3W5Ho.js";import d from"./Help.stories-C1ENEfX5.js";import k from"./RadioButton.stories-IwJ8usjq.js";import{RadioPanel as u}from"./RadioPanel.stories-DJ8WegQX.js";import{F as g}from"./FieldGroup-ClHRRhCS.js";import{C as h}from"./Checkbox-CBNM_fq3.js";import{R as b}from"./RadioPanel-E5AhCJmM.js";import{H as x}from"./Help-zgtq20BY.js";import{R as C}from"./RadioButton-D_KWTOW6.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CD1hQHh9.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-B8Xp9z_n.js";import"./SlotComponent-pYXuDg3x.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CuSZ21-x.js";import"./usePreviousValue-ByhcggHI.js";import"./Loader-BnlrI2NP.js";import"./useDelayedRender-CjNQpH3P.js";import"./useId-B6w3iWS2.js";import"./Label-DRGKKxNk.js";import"./SupportLabel-DzWMiHe-.js";import"./SuccessIcon-J63i7a-2.js";import"./Icon-tzs4mydT.js";import"./WarningIcon-ZhtQlneu.js";import"./Text-B80Z8GAB.js";import"./BaseRadioButton.stories-CWRo-E5V.js";import"./BaseRadioButton-CEuHncY8.js";import"./Title-CjukuHgE.js";import"./Card-zR49itI-.js";import"./Tag-C0ARUjvZ.js";import"./ExpandablePanel-JG8m633F.js";import"./useAnimatedHeightBetween-DoxxjdQQ.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-B3VDS22S.js";import"./Expander-Bo5Wl38H.js";import"./ChevronDownIcon-BSjtTKDI.js";import"./ChevronUpIcon-DwGK4ns2.js";import"./ListItem-2ATKK41c.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
