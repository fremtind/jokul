import{r as p,j as s}from"./iframe-CsuesLvs.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-CI2ns0DH.js";import{CheckboxStory as c}from"./Checkbox.stories-D36K4Aa9.js";import k from"./Help.stories-Dh0TfHjv.js";import u from"./RadioButton.stories-Cf_uooNa.js";import{RadioPanel as g}from"./RadioPanel.stories-DeGN2Bdm.js";import{F as h}from"./FieldGroup-D6hCuFUA.js";import{C as b}from"./Checkbox-BThyHCr3.js";import{R as x}from"./RadioPanel-Cwt4Q6ZZ.js";import{H as C}from"./Help-BM-_LPe5.js";import{R as G}from"./RadioButton-DL4omw8U.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-Caoj1ju5.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-CdzzIxNm.js";import"./SlotComponent-CPaELwF1.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BVHlXXbG.js";import"./usePreviousValue-Db-Mt9Cn.js";import"./Loader-BsrnVwyh.js";import"./useDelayedRender-BJBETy10.js";import"./useId-BB74Kf-R.js";import"./Label-Dch-4MHU.js";import"./SupportLabel-D-KN_pZW.js";import"./SuccessIcon-6bnnhFGe.js";import"./Icon-BlI_5zzl.js";import"./WarningIcon-D0ynVBd-.js";import"./Text-BTtUDpJ5.js";import"./BaseRadioButton.stories-DeAntLIL.js";import"./BaseRadioButton-DjxJeC_W.js";import"./Title-DOetwn7n.js";import"./Card-BwYwH4h6.js";import"./Tag-Da12-2Hg.js";import"./ExpandablePanel-B6uHuhzE.js";import"./useAnimatedHeightBetween-DhCf2PGt.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-BHiO1mIv.js";import"./Expander-8zgKQlP6.js";import"./ChevronDownIcon-B4vmDJxY.js";import"./ChevronUpIcon-CW0P7nHB.js";import"./ListItem-lY1QhbsO.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
