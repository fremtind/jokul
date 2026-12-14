import{r as p,j as s}from"./iframe-CNbrUPJf.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-DKABUm_t.js";import{CheckboxStory as c}from"./Checkbox.stories-DYKcpe1R.js";import k from"./Help.stories-BhfcdJ2T.js";import u from"./RadioButton.stories-Byvh8dkL.js";import{RadioPanel as g}from"./RadioPanel.stories-PN959pRf.js";import{F as h}from"./FieldGroup-iOcTv7IF.js";import{C as b}from"./Checkbox-Bh6FuZi1.js";import{R as x}from"./RadioPanel-zEdcT7ZD.js";import{H as C}from"./Help-9lU6__ao.js";import{R as G}from"./RadioButton-OD2-j1Tw.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-D4J0cXPT.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-CdtZBJnI.js";import"./SlotComponent-CtPI9HTR.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Czg9MZUM.js";import"./usePreviousValue-DNXf5z6s.js";import"./Loader-SL7NLJLp.js";import"./useDelayedRender-0j7I5Xce.js";import"./useId-C91VEd_0.js";import"./Label-CWr3Kz6a.js";import"./SupportLabel-BSBIvTXT.js";import"./SuccessIcon-DAZL3QJm.js";import"./Icon-dIbgQSsI.js";import"./WarningIcon-Daym57e4.js";import"./Text-DB_H5kgm.js";import"./BaseRadioButton.stories-CGYRU-A6.js";import"./BaseRadioButton-Bwc2k7il.js";import"./Title-CyD-ueoH.js";import"./Card-BWKVJMMQ.js";import"./Tag-B0zxTANp.js";import"./ExpandablePanel-CwjoX08G.js";import"./useAnimatedHeightBetween-U17ApT_I.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-BmZdI12t.js";import"./Expander-fnHqBSLs.js";import"./ChevronDownIcon-C9g6_her.js";import"./ChevronUpIcon-DfE9oQQi.js";import"./ListItem-Coac051A.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
