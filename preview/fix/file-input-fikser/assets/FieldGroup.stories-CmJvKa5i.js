import{r as p,j as s}from"./iframe-7e9Ln66a.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-CnXoLlaF.js";import{CheckboxStory as c}from"./Checkbox.stories-D7nXRdR5.js";import k from"./Help.stories-h4XJBzxr.js";import u from"./RadioButton.stories-CpQCpyMx.js";import{RadioPanel as g}from"./RadioPanel.stories-BVLpurK7.js";import{F as h}from"./FieldGroup-BbFRtqRh.js";import{C as b}from"./Checkbox-BsuQme-d.js";import{R as x}from"./RadioPanel-BRoTYitY.js";import{H as C}from"./Help-CEQA4G4J.js";import{R as G}from"./RadioButton-nuBLbYxw.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-Bja2Kx6c.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-B4jCg4kX.js";import"./SlotComponent-4C4gSlpV.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-C8ir4jpR.js";import"./usePreviousValue-CdkKLp7N.js";import"./Loader-AtPmjzFJ.js";import"./useDelayedRender-BHkqAC4Z.js";import"./useId-DiwEVK5f.js";import"./Label-J0C1UAM5.js";import"./SupportLabel-s_tFmPmR.js";import"./SuccessIcon-BJ6KbA5t.js";import"./Icon-JI42q8CX.js";import"./WarningIcon-DDXfbxbx.js";import"./Text-C_AIbBVE.js";import"./BaseRadioButton.stories-CDhWb_Er.js";import"./BaseRadioButton-CFRAqJ3-.js";import"./Title-OH9bZDYM.js";import"./Card-BcBw-br1.js";import"./Tag-fwloFKG7.js";import"./ExpandablePanel-CNOafE3X.js";import"./useAnimatedHeightBetween-sn_35fHl.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-eOjJ7TV7.js";import"./Expander-BxkMb01E.js";import"./ChevronDownIcon-BwyDn-5P.js";import"./ChevronUpIcon-DSHkXq17.js";import"./ListItem-CNJwEDwm.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
