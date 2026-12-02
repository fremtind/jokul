import{r as p,j as s}from"./iframe-iZEUmIZS.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-N5rxqs2H.js";import{CheckboxStory as c}from"./Checkbox.stories-BLYGHodt.js";import k from"./Help.stories-dgRMoN_9.js";import u from"./RadioButton.stories-C4qlBSAk.js";import{RadioPanel as g}from"./RadioPanel.stories-Bd2Hox9X.js";import{F as h}from"./FieldGroup-to2x3w9A.js";import{C as b}from"./Checkbox-wLunXgo7.js";import{R as x}from"./RadioPanel-DvPuZUDE.js";import{H as C}from"./Help-B5l7I8SO.js";import{R as G}from"./RadioButton-dNiEHxxo.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CZFkZmM0.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-CWIYiefB.js";import"./SlotComponent-BJEDIgDI.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DDezEYPW.js";import"./usePreviousValue-ChvBRbes.js";import"./Loader-3QGRMqFZ.js";import"./useDelayedRender-DAGXCh5A.js";import"./useId-CmIL1JYy.js";import"./Label-JlqrVF7E.js";import"./SupportLabel-DWGMEokY.js";import"./SuccessIcon-CqxcS9Gl.js";import"./Icon-jUNvkgLQ.js";import"./WarningIcon-BSumTTBY.js";import"./Text-DDvvJH74.js";import"./BaseRadioButton.stories-Ba6ksOCZ.js";import"./BaseRadioButton-BwkLd6jN.js";import"./Title-DYkg0WcW.js";import"./Card-BzPFeTb6.js";import"./Tag-RBKC1G_d.js";import"./ExpandablePanel-BR4U7m0S.js";import"./useAnimatedHeightBetween-DgU02HJQ.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-qqM6Lws3.js";import"./Expander-CjXysnak.js";import"./ChevronDownIcon-D6RNha1W.js";import"./ChevronUpIcon-DhMC6cL7.js";import"./ListItem-XC7WjxQu.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
