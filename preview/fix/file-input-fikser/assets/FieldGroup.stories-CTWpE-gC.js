import{r as p,j as s}from"./iframe-LeTffs_n.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-ZqjheHh8.js";import{CheckboxStory as c}from"./Checkbox.stories-CXOlljOD.js";import k from"./Help.stories-BeBinmQ4.js";import u from"./RadioButton.stories-Ds_54h0N.js";import{RadioPanel as g}from"./RadioPanel.stories-Co1J2y12.js";import{F as h}from"./FieldGroup-ABenrori.js";import{C as b}from"./Checkbox-DFwpdttU.js";import{R as x}from"./RadioPanel-DZiNHS5x.js";import{H as C}from"./Help-_4SPyrj-.js";import{R as G}from"./RadioButton-CnQTawdM.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-D5ZOfRTN.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-D3Bwp8vK.js";import"./SlotComponent-CNRyedt_.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-SbPHmirJ.js";import"./usePreviousValue-DtOMnZ5U.js";import"./Loader-BDbh_0lG.js";import"./useDelayedRender-DyozktLP.js";import"./useId-B0WawbBG.js";import"./Label-CCA823J6.js";import"./SupportLabel-BkNoPM-e.js";import"./SuccessIcon-HSYAOEtP.js";import"./Icon-BI5Dcgle.js";import"./WarningIcon-BIL2Aj4C.js";import"./Text-CJf478VZ.js";import"./BaseRadioButton.stories-GXhfaWJ_.js";import"./BaseRadioButton-BuPfD_V9.js";import"./Title-SA7GqUH5.js";import"./Card-DZbpuwHu.js";import"./Tag-NQ9EGRWa.js";import"./ExpandablePanel-CPqsnK9C.js";import"./useAnimatedHeightBetween-C71rXGl0.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CIuu8-7X.js";import"./Expander-Bu4IGHSo.js";import"./ChevronDownIcon-BzHE8opJ.js";import"./ChevronUpIcon-uLeW21Ns.js";import"./ListItem-CIp0wGNa.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
