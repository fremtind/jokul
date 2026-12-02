import{r as p,j as s}from"./iframe-Ce49fT1R.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-C5sy_2Hy.js";import{CheckboxStory as c}from"./Checkbox.stories-BaWGk3Le.js";import k from"./Help.stories-C1qxwg94.js";import u from"./RadioButton.stories-DpqKmOyx.js";import{RadioPanel as g}from"./RadioPanel.stories-Ck6F_mzp.js";import{F as h}from"./FieldGroup-BK0fHh-w.js";import{C as b}from"./Checkbox-ClPc6eUG.js";import{R as x}from"./RadioPanel-Cf61_FWx.js";import{H as C}from"./Help-C6rcIPZ0.js";import{R as G}from"./RadioButton-CvbyfPmx.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-C-pKtWz_.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-ByDZgeR8.js";import"./SlotComponent-BD9ufTg4.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CJlf-4iN.js";import"./usePreviousValue-CCl7XkOq.js";import"./Loader-C9qeZPnW.js";import"./useDelayedRender-4eU-Gk05.js";import"./useId-C1pg3X6N.js";import"./Label-BKpmt_sB.js";import"./SupportLabel-Dl0l5Lsw.js";import"./SuccessIcon-BRT1I1V-.js";import"./Icon-DkWmDNTc.js";import"./WarningIcon-CaN_n5hs.js";import"./Text-1bY9ALz_.js";import"./BaseRadioButton.stories-0bYBm9mc.js";import"./BaseRadioButton-CQvsoAoK.js";import"./Title-BwOn9Ory.js";import"./Card-CDl9cr7m.js";import"./Tag-tCfQoo34.js";import"./ExpandablePanel-Dn0YE3d5.js";import"./useAnimatedHeightBetween-DaVdVTD_.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-ChvvfPqc.js";import"./Expander-BWKkRy6C.js";import"./ChevronDownIcon-gIEvvXbY.js";import"./ChevronUpIcon-DHpQ7Cl8.js";import"./ListItem-COj4iZBy.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
