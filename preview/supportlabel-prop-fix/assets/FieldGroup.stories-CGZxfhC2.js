import{r as p,j as s}from"./iframe-DJv4Gmn-.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-Bn3LNr1S.js";import{CheckboxStory as c}from"./Checkbox.stories-B7IL0uWn.js";import k from"./Help.stories-B9JbxTDG.js";import u from"./RadioButton.stories-Cj8Odsdq.js";import{RadioPanel as g}from"./RadioPanel.stories-B-llpefp.js";import{F as h}from"./FieldGroup-DAdxGBp0.js";import{C as b}from"./Checkbox-DY_6Zpse.js";import{R as x}from"./RadioPanel-B2kjrsfD.js";import{H as C}from"./Help-CijTfxX1.js";import{R as G}from"./RadioButton-DbEYZyEl.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-B3FdlfzM.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-DY8oj7EV.js";import"./SlotComponent-Cj6Gi_Gq.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CslfL3k6.js";import"./usePreviousValue-CU88uIC0.js";import"./Loader-BresTYfq.js";import"./useDelayedRender-j3g6flz-.js";import"./useId-DwwVha2X.js";import"./Label-CIeXLTnL.js";import"./SupportLabel-DFDvshPz.js";import"./SuccessIcon-KMuMIRIc.js";import"./Icon-DeZI52iN.js";import"./WarningIcon-DexFvxbs.js";import"./Text-C_TUw0ks.js";import"./BaseRadioButton.stories-BVbdcfVQ.js";import"./BaseRadioButton-Ds7as-Kr.js";import"./Title-BM1iRBcx.js";import"./Card-QN84rd7m.js";import"./Tag-h-lye_4v.js";import"./ExpandablePanel-BVVDxekV.js";import"./useAnimatedHeightBetween-qwCL6i0T.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-S_O1BmOP.js";import"./Expander-DdKwq7Hz.js";import"./ChevronDownIcon-D60UZ_61.js";import"./ChevronUpIcon-DgMk6-sN.js";import"./ListItem-Ca5JH405.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
