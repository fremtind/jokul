import{r as p,j as s}from"./iframe-CmOwF6XP.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-yV1upZJ9.js";import{CheckboxStory as c}from"./Checkbox.stories-BVKT2EoL.js";import k from"./Help.stories-BSz0TNak.js";import u from"./RadioButton.stories-3w6K4CU3.js";import{RadioPanel as g}from"./RadioPanel.stories-C1b0WGTT.js";import{F as h}from"./FieldGroup-Cx7kqfrv.js";import{C as b}from"./Checkbox-B0I0d1-Z.js";import{R as x}from"./RadioPanel-Bj0C2L9a.js";import{H as C}from"./Help-ieRHbHYp.js";import{R as G}from"./RadioButton-DR8PHVA-.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-sWEFovlU.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-B0ROKab5.js";import"./SlotComponent-DY9p3GpS.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-8djcQyZn.js";import"./usePreviousValue-wzib1ZoZ.js";import"./Loader-aLJitc9Z.js";import"./useDelayedRender-BkSBU37E.js";import"./useId-C1LIibqu.js";import"./Label-Be_xxOIG.js";import"./SupportLabel-RKcToq44.js";import"./SuccessIcon-CggCX7ij.js";import"./Icon-Bbzk8V2u.js";import"./WarningIcon-Bmef9hpp.js";import"./Text-D8CChFTy.js";import"./BaseRadioButton.stories-CA6K0w3S.js";import"./BaseRadioButton-nBMvrVEA.js";import"./Title-BKU4pWCq.js";import"./Card-B7U0OPG_.js";import"./Tag-zqAtwUeD.js";import"./ExpandablePanel-DU-ZOaPc.js";import"./useAnimatedHeightBetween-BdHz4i_T.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CvnwIvXj.js";import"./Expander-B3fj8iK9.js";import"./ChevronDownIcon-Cmv25VXi.js";import"./ChevronUpIcon-Y2wP7293.js";import"./ListItem-ChtxdzNL.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
