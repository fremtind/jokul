import{r as p,j as s}from"./iframe-DMxV6vYM.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-Cu8mwguJ.js";import{CheckboxStory as c}from"./Checkbox.stories-DDjs0VvM.js";import k from"./Help.stories-BI7AyBbP.js";import u from"./RadioButton.stories-C0vFATmK.js";import{RadioPanel as g}from"./RadioPanel.stories-C7Ox_xbN.js";import{F as h}from"./FieldGroup-BHUNQqFw.js";import{C as b}from"./Checkbox-DJrLFW7H.js";import{R as x}from"./RadioPanel-BbsRvfa3.js";import{H as C}from"./Help-DoFZPg8H.js";import{R as G}from"./RadioButton-Bjm2Gsyf.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DeMmRCT6.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-m3m8e9EH.js";import"./SlotComponent-BqNRuxzI.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-nLv0NZ6s.js";import"./usePreviousValue-C3ByUAdp.js";import"./Loader-ClR3KEt_.js";import"./useDelayedRender-BY9S4fSx.js";import"./useId-w7srGMYG.js";import"./Label-BMx3wpSr.js";import"./SupportLabel-BhiBmqyo.js";import"./SuccessIcon-3h9FRjfe.js";import"./Icon-DCJWu3hV.js";import"./WarningIcon-4O88CSw6.js";import"./Text-C7j6UNFa.js";import"./BaseRadioButton.stories-6qf-xpAM.js";import"./BaseRadioButton-B3QmZYo1.js";import"./Title-Dn3oTBFJ.js";import"./Card-BF8RcODf.js";import"./Tag-BQuowuz-.js";import"./ExpandablePanel-BnIWrXBR.js";import"./useAnimatedHeightBetween-CuFGo6ux.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DojwuIlx.js";import"./Expander-CI9FNgnh.js";import"./ChevronDownIcon-C_DeqZy1.js";import"./ChevronUpIcon-Ckjukd75.js";import"./ListItem-DmC4oEdy.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
