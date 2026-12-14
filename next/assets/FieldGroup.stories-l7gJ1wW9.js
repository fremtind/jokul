import{r as p,j as s}from"./iframe-DGGZgULz.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-Clw8LVz9.js";import{CheckboxStory as c}from"./Checkbox.stories-Cj9zUv2U.js";import k from"./Help.stories-VknGih9g.js";import u from"./RadioButton.stories-CbUGrbfQ.js";import{RadioPanel as g}from"./RadioPanel.stories-BvDtBdmS.js";import{F as h}from"./FieldGroup-VGXq0BHC.js";import{C as b}from"./Checkbox-CXLplDo6.js";import{R as x}from"./RadioPanel-DMpV1x2C.js";import{H as C}from"./Help-SwbU7FNO.js";import{R as G}from"./RadioButton-CXlqcHhI.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-gEyZdD36.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-t4EmLvWV.js";import"./SlotComponent-RHony_qW.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Ch83rqh3.js";import"./usePreviousValue-ereyCOQL.js";import"./Loader-DOd_96dJ.js";import"./useDelayedRender-CZbfxRq_.js";import"./useId-BqBZ1HD9.js";import"./Label-BeMuJpXQ.js";import"./SupportLabel-3gNSFyJl.js";import"./SuccessIcon-BdDSGOzJ.js";import"./Icon-_Ql33EeV.js";import"./WarningIcon-Uvs7JDt-.js";import"./Text-DIh1YxpP.js";import"./BaseRadioButton.stories-D8MlomMk.js";import"./BaseRadioButton-BrLUeTDL.js";import"./Title-Dc8Tn9MZ.js";import"./Card-CQK2QklY.js";import"./Tag-DP1FAg1F.js";import"./ExpandablePanel-CtZUteFP.js";import"./useAnimatedHeightBetween-Ck0py_Vi.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-C6EOzBEu.js";import"./Expander-yvIuoae_.js";import"./ChevronDownIcon-Cje5D6pm.js";import"./ChevronUpIcon-BRO8zJrP.js";import"./ListItem-BITvFq2j.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
