import{r as p,j as s}from"./iframe-Bggiod2p.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-BGouNRps.js";import{CheckboxStory as c}from"./Checkbox.stories-BqujmfNU.js";import k from"./Help.stories-8sPQtZzZ.js";import u from"./RadioButton.stories-CxUskxTV.js";import{RadioPanel as g}from"./RadioPanel.stories-DcxRIM8F.js";import{F as h}from"./FieldGroup-KD253qgx.js";import{C as b}from"./Checkbox-DfHPOZN6.js";import{R as x}from"./RadioPanel-BaF7CsE_.js";import{H as C}from"./Help-DwwIHmDG.js";import{R as G}from"./RadioButton-B4cErPqE.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-q-ICUBji.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-B0IpDEwJ.js";import"./SlotComponent-BtFsHcHy.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-d8vnV1tF.js";import"./usePreviousValue-D2o69DYX.js";import"./Loader-C7WCgIPv.js";import"./useDelayedRender-CGxj1Nnn.js";import"./useId-vde0cldQ.js";import"./Label-BhCAwWzw.js";import"./SupportLabel-BFOI0BxL.js";import"./SuccessIcon-BJ5E7zOS.js";import"./Icon--4sPwTP0.js";import"./WarningIcon-s36eztZH.js";import"./Text-EMkviNLD.js";import"./BaseRadioButton.stories-Clg6pe3l.js";import"./BaseRadioButton-OsH6lELO.js";import"./Title-A6cNoWS4.js";import"./Card-Bj__JUVC.js";import"./Tag-BdulrMjW.js";import"./ExpandablePanel-kKCDk-Qx.js";import"./useAnimatedHeightBetween-BSaQmkJY.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-PLsH3cpr.js";import"./Expander-BD4jPscd.js";import"./ChevronDownIcon-CNXLc21Q.js";import"./ChevronUpIcon-Cnq6Cn4K.js";import"./ListItem-DB5odkKl.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
