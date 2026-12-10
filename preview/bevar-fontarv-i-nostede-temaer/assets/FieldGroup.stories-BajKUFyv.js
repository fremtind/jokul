import{r as p,j as s}from"./iframe-B6KUluM9.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-CGyIbgar.js";import{CheckboxStory as c}from"./Checkbox.stories-ObtdesIF.js";import k from"./Help.stories-CvTNc0JJ.js";import u from"./RadioButton.stories-pUWjTrap.js";import{RadioPanel as g}from"./RadioPanel.stories-CX2VxzbL.js";import{F as h}from"./FieldGroup-Costmiru.js";import{C as b}from"./Checkbox-C2MrutXZ.js";import{R as x}from"./RadioPanel-CeqgmeIX.js";import{H as C}from"./Help-NxhT7smM.js";import{R as G}from"./RadioButton-BtWExaaZ.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-P6dM7CoN.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-B38w1hir.js";import"./SlotComponent-CFyhyaep.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-qcF6a9ql.js";import"./usePreviousValue-CAz5vZUu.js";import"./Loader-BztZX7CT.js";import"./useDelayedRender-CDiPKoaz.js";import"./useId-DMYeZ_6O.js";import"./Label-CI4kOlrp.js";import"./SupportLabel-DPrsmSXe.js";import"./SuccessIcon-Bo5fA8OC.js";import"./Icon-BV3y3uKu.js";import"./WarningIcon-COQLxe6W.js";import"./Text-B87c3h7h.js";import"./BaseRadioButton.stories-bf56WlG8.js";import"./BaseRadioButton-Cu85OGCT.js";import"./Title-CtGASv1k.js";import"./Card-C0K_zqEc.js";import"./Tag-Ca-aKeD7.js";import"./ExpandablePanel-91htl8dQ.js";import"./useAnimatedHeightBetween-CGRHyffv.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-B070oaK0.js";import"./Expander-XapzGQm6.js";import"./ChevronDownIcon-DjUT_R5L.js";import"./ChevronUpIcon-DtuTjeoI.js";import"./ListItem-DWOHaguR.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
