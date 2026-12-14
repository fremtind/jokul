import{r as p,j as s}from"./iframe-brBSridl.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-C0wsWODn.js";import{CheckboxStory as c}from"./Checkbox.stories-Bp7t7f2b.js";import k from"./Help.stories-BduI3ReK.js";import u from"./RadioButton.stories-BnkYivyc.js";import{RadioPanel as g}from"./RadioPanel.stories-B2KYseob.js";import{F as h}from"./FieldGroup-CNGXPnyV.js";import{C as b}from"./Checkbox-4UZwjU11.js";import{R as x}from"./RadioPanel-CVffW6VZ.js";import{H as C}from"./Help-C35ZcXbF.js";import{R as G}from"./RadioButton-WfgKS7kZ.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CWVRVaP3.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-B1a6V7kt.js";import"./SlotComponent-etpxSXXJ.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DUqBcOuZ.js";import"./usePreviousValue-97o3VGJ9.js";import"./Loader-BoM5m2KD.js";import"./useDelayedRender-B9jY2J_A.js";import"./useId-CTUvJNa4.js";import"./Label-Bma7sCJX.js";import"./SupportLabel-yocNNpnC.js";import"./SuccessIcon-DW0atxtM.js";import"./Icon-zl8ArWK3.js";import"./WarningIcon-NMfk91CB.js";import"./Text-BQ6bZb0a.js";import"./BaseRadioButton.stories-BU_A08Fg.js";import"./BaseRadioButton-CEthx8by.js";import"./Title-BT8aFETv.js";import"./Card-SMKlTTro.js";import"./Tag-CyXUSgmz.js";import"./ExpandablePanel-CYpFfOSO.js";import"./useAnimatedHeightBetween-Bc0NSDRB.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-Co2q0yCe.js";import"./Expander-BghNlI_S.js";import"./ChevronDownIcon-CwE4J8rv.js";import"./ChevronUpIcon-DV1AqF0o.js";import"./ListItem-BLvJWNu3.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
