import{r as p,j as s}from"./iframe-D0JqGClt.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-Btprf6WU.js";import{CheckboxStory as c}from"./Checkbox.stories-DQnUcitE.js";import k from"./Help.stories-DiKBOnXg.js";import u from"./RadioButton.stories-B2H6B6Yt.js";import{RadioPanel as g}from"./RadioPanel.stories-fdS0r-49.js";import{F as h}from"./FieldGroup-B0mErKSl.js";import{C as b}from"./Checkbox-BkdAlsBU.js";import{R as x}from"./RadioPanel-0phi1Cya.js";import{H as C}from"./Help-DXwkgASQ.js";import{R as G}from"./RadioButton-Ln6lzvbE.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CqSwRt3L.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-DUAi2PR4.js";import"./SlotComponent-CLZADd7K.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-D8PDxCrs.js";import"./usePreviousValue-CmPtNFg5.js";import"./Loader-DLP0uGsf.js";import"./useDelayedRender-DWoMQzIC.js";import"./useId-CXFIfL0a.js";import"./Label-Coyzjlzg.js";import"./SupportLabel-Dkth-yRQ.js";import"./SuccessIcon-B0rBJHqV.js";import"./Icon-CRnoeFHK.js";import"./WarningIcon-dyE-I2Po.js";import"./Text-Btx1C8GZ.js";import"./BaseRadioButton.stories-CBEFcmFZ.js";import"./BaseRadioButton-BBfPkRaX.js";import"./Title-CrDBOnq3.js";import"./Card-By_ycH5-.js";import"./Tag-1xf5UOgo.js";import"./ExpandablePanel-CY1Osti6.js";import"./useAnimatedHeightBetween-DHTocNmZ.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CS6js9ao.js";import"./Expander-Df5aLh27.js";import"./ChevronDownIcon-yYDhu8oA.js";import"./ChevronUpIcon-nNtaSj2b.js";import"./ListItem-DravC-Lv.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
