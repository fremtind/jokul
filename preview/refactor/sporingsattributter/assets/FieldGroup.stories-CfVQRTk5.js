import{r as p,j as s}from"./iframe-DeI4AdVv.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-DfJJ9rAF.js";import{CheckboxStory as c}from"./Checkbox.stories-Cvt6wLO_.js";import k from"./Help.stories-YY_hMEeX.js";import u from"./RadioButton.stories-BjXqwcwi.js";import{RadioPanel as g}from"./RadioPanel.stories-0geDgxQV.js";import{F as h}from"./FieldGroup-B74tAqmq.js";import{C as b}from"./Checkbox-CToHAs28.js";import{R as x}from"./RadioPanel-QEH28Mnl.js";import{H as C}from"./Help-CvcVJvN5.js";import{R as G}from"./RadioButton-BtbIA98C.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-C_9wlszp.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-DbXV198x.js";import"./SlotComponent-CzitN_cj.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-B9ieHqRi.js";import"./usePreviousValue-OjaRZBnD.js";import"./Loader-CeECn5Gm.js";import"./useDelayedRender-CBPrcAhB.js";import"./useId-CYS8ku76.js";import"./Label-BWL3inzJ.js";import"./SupportLabel-DVKW8eUL.js";import"./SuccessIcon-cbK5mGmj.js";import"./Icon-ByIpTXrl.js";import"./WarningIcon-D1FChgLq.js";import"./Text-CdNYV8IR.js";import"./BaseRadioButton.stories-f6uXEXQ4.js";import"./BaseRadioButton-DD2HYNjn.js";import"./Title-BKsvcE7J.js";import"./Card-CcC9CULK.js";import"./Tag-CclQwV9i.js";import"./ExpandablePanel-BVwncqwE.js";import"./useAnimatedHeightBetween-0f_Gr2mF.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-C8HZ8KjI.js";import"./Expander-Bs9QV0tR.js";import"./ChevronDownIcon-BDr55lX-.js";import"./ChevronUpIcon-ezHwA0Oa.js";import"./ListItem-7FjqJXpR.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "Legend som sideoverskrift",
  args: {
    legend: "Hvordan vil du bli kontaktet?",
    labelProps: {
      pageHeading: true
    }
  }
}`,...n.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Field Group med tooltip",
  args: {
    tooltip: <Help {...HelpStories.args} />
  }
}`,...m.parameters?.docs?.source}}};export{r as FieldGroupCheckboxGroup,a as FieldGroupCheckboxPanelGroup,t as FieldGroupRadioPanelGroup,m as GroupWithTooltip,n as LegendSomSideoverskrift,o as RadioGroup,de as __namedExportsOrder,le as default};
