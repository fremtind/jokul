import{r as p,j as s}from"./iframe-98CoD5DT.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-qeZ1dWqn.js";import{CheckboxStory as c}from"./Checkbox.stories-lyKUzvkf.js";import k from"./Help.stories-D15rEor1.js";import u from"./RadioButton.stories-3q9PptoF.js";import{RadioPanel as g}from"./RadioPanel.stories-YZFCCsRA.js";import{F as h}from"./FieldGroup-CReo0zOb.js";import{C as b}from"./Checkbox-DEIA62G6.js";import{R as x}from"./RadioPanel-DYLqUEvF.js";import{H as C}from"./Help-a8s-d0St.js";import{R as G}from"./RadioButton-D0yhNoE5.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-PgD-s76E.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-B-5yXQks.js";import"./SlotComponent-CF2C3j90.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-D2EZ-8Nv.js";import"./usePreviousValue-DDJmamrC.js";import"./Loader-DV8jqq8a.js";import"./useDelayedRender-CXludFOP.js";import"./useId-CGOW2skT.js";import"./Label-fGnsDLIX.js";import"./SupportLabel-vqT83Tut.js";import"./SuccessIcon-8f3hgSnF.js";import"./Icon-DfxzCg3F.js";import"./WarningIcon-BE3N4wOq.js";import"./Text-B7RZLt3p.js";import"./BaseRadioButton.stories-tIYlPRpV.js";import"./BaseRadioButton-CI2dOmqH.js";import"./Title-DwOd1nuK.js";import"./Card-Cpjm5Ddc.js";import"./Tag-D4YgyonW.js";import"./ExpandablePanel-CkekYV2c.js";import"./useAnimatedHeightBetween-BQW0Jctv.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-C4TAl8k9.js";import"./Expander-BTEnXzyc.js";import"./ChevronDownIcon-DE3n1XP-.js";import"./ChevronUpIcon-Bp4inf_j.js";import"./ListItem-Gcq2SCbR.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
