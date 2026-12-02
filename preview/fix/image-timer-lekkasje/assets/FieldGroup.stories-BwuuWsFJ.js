import{r as p,j as s}from"./iframe-Clq4IoYG.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-DDj5vU0Y.js";import{CheckboxStory as c}from"./Checkbox.stories-DSdFEQzQ.js";import k from"./Help.stories-C14_6dPq.js";import u from"./RadioButton.stories-Dl-z5e6N.js";import{RadioPanel as g}from"./RadioPanel.stories-BV6Ju5Nl.js";import{F as h}from"./FieldGroup-CEF8UZQH.js";import{C as b}from"./Checkbox-C8LEetHK.js";import{R as x}from"./RadioPanel-BlZi5eSX.js";import{H as C}from"./Help-Cxmyrz1Q.js";import{R as G}from"./RadioButton-BUnO1SIg.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BWKoJEPE.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-DLTldvzU.js";import"./SlotComponent-DCOjRE46.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-uiusj6QI.js";import"./usePreviousValue-DcnidzQE.js";import"./Loader-B8myrKbb.js";import"./useDelayedRender-Bpq8kroB.js";import"./useId-de9wSW5e.js";import"./Label-BKx4nAoJ.js";import"./SupportLabel-Ce5Gxw1n.js";import"./SuccessIcon-CVLsKt65.js";import"./Icon-B0Rjkb01.js";import"./WarningIcon-u9hNb45i.js";import"./Text-DrCtEs0h.js";import"./BaseRadioButton.stories-BO6Fhf-S.js";import"./BaseRadioButton-C1z_2qGn.js";import"./Title-BKkn6Nlf.js";import"./Card-BLalESlg.js";import"./Tag-Cqk0FLZR.js";import"./ExpandablePanel-DiL0lEIi.js";import"./useAnimatedHeightBetween-BwYS9FvG.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-D02TVXc3.js";import"./Expander-CyG7oKLh.js";import"./ChevronDownIcon-STsfgZgD.js";import"./ChevronUpIcon-BOHT3xdK.js";import"./ListItem-Dr9d60zi.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
