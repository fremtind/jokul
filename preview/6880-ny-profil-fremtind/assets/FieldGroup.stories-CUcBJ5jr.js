import{r as p,j as s}from"./iframe-DHUAF3TA.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-SkUp9DQf.js";import{CheckboxStory as c}from"./Checkbox.stories-CoVzAMBE.js";import k from"./Help.stories-B8zEbxul.js";import u from"./RadioButton.stories-B44S5G4t.js";import{RadioPanel as g}from"./RadioPanel.stories-D-76JeWW.js";import{F as h}from"./FieldGroup-DVdEYOjG.js";import{C as b}from"./Checkbox-DV5vv0Ic.js";import{R as x}from"./RadioPanel-PGdkJ6zD.js";import{H as C}from"./Help-q-5hig8q.js";import{R as G}from"./RadioButton-pktzhExb.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-D6ke0HSg.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-BPghzTbd.js";import"./SlotComponent-DE-ah7aU.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DajCdVFZ.js";import"./usePreviousValue-B3p1xBPc.js";import"./Loader-48j5zlUz.js";import"./useDelayedRender-DkRS8wLs.js";import"./useId-D96CtSgy.js";import"./Label-LfeNkBS6.js";import"./SupportLabel-C92fsnc4.js";import"./SuccessIcon-W3-3Hv-o.js";import"./Icon-BenoyVBa.js";import"./WarningIcon-znKh3E-R.js";import"./Text-Dizk2wrq.js";import"./BaseRadioButton.stories-DMvi6aZb.js";import"./BaseRadioButton-BU5rwfCm.js";import"./Title-DinDTcrk.js";import"./Card-poEQLTyi.js";import"./Tag-BtHC76tq.js";import"./ExpandablePanel-QLwTEdoC.js";import"./useAnimatedHeightBetween-DYF0ixHW.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CPY7wJEP.js";import"./Expander-0c2Vv8EA.js";import"./ChevronDownIcon-BVXRCGB9.js";import"./ChevronUpIcon-CdnRR96i.js";import"./ListItem-DHsEDUEu.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
