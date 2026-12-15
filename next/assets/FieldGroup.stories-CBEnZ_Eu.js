import{r as p,j as s}from"./iframe-DT0ALK0o.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-C-vom_Rx.js";import{CheckboxStory as c}from"./Checkbox.stories-Cpg9etHK.js";import k from"./Help.stories-BQC6QnI3.js";import u from"./RadioButton.stories-B80txeHM.js";import{RadioPanel as g}from"./RadioPanel.stories-l_Djltvs.js";import{F as h}from"./FieldGroup-rwBx6Hou.js";import{C as b}from"./Checkbox-yAqrcDJz.js";import{R as x}from"./RadioPanel-_thWr7Qc.js";import{H as C}from"./Help-Dd1SrX8T.js";import{R as G}from"./RadioButton-Bv0cJY_X.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DgQ_P7Oa.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-BiSP8Mt4.js";import"./SlotComponent-BFmvkorA.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-B3lX6RLg.js";import"./usePreviousValue-BOehxRuw.js";import"./Loader-Dw9EE5xD.js";import"./useDelayedRender-Cc980XZH.js";import"./useId-gYqQmdRD.js";import"./Label-CpIB0p4_.js";import"./SupportLabel-B6rwGIeT.js";import"./SuccessIcon-1lff3Ngc.js";import"./Icon-CA4Ygp0D.js";import"./WarningIcon-DC-_t8vY.js";import"./Text-DgKoWUEu.js";import"./BaseRadioButton.stories-BvW25c8M.js";import"./BaseRadioButton-C_qfegSK.js";import"./Title-CrVR1FGs.js";import"./Card-CxAFqdlv.js";import"./Tag-BzId_HRy.js";import"./ExpandablePanel-D8067ZXc.js";import"./useAnimatedHeightBetween-zZxDsKBw.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-BUncBa35.js";import"./Expander-ys1MrEYw.js";import"./ChevronDownIcon-CnP0XB3_.js";import"./ChevronUpIcon-DRf7Xy9s.js";import"./ListItem-BKj5T12U.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
