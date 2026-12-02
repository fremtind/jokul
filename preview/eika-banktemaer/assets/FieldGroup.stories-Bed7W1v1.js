import{r as p,j as s}from"./iframe-BBgzzYnx.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-CwBHUGkC.js";import{CheckboxStory as c}from"./Checkbox.stories-DMgO0xRp.js";import k from"./Help.stories-BpDgOIEu.js";import u from"./RadioButton.stories-CMlkf3L5.js";import{RadioPanel as g}from"./RadioPanel.stories-UaNU1yjc.js";import{F as h}from"./FieldGroup-CJmylc0b.js";import{C as b}from"./Checkbox-BmPapben.js";import{R as x}from"./RadioPanel-DYOKgFBi.js";import{H as C}from"./Help-cxUl9oA-.js";import{R as G}from"./RadioButton-DOOXIxb3.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BlMjPm5E.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-B3ibe_XS.js";import"./SlotComponent-B9dIwRsA.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DDxNYUT6.js";import"./usePreviousValue-CXyKpiLr.js";import"./Loader-CMpqhyAm.js";import"./useDelayedRender-B2GSIF5J.js";import"./useId-D2qQTbuV.js";import"./Label-B6Yj3d7N.js";import"./SupportLabel-cmQ9hPWv.js";import"./SuccessIcon-Bh9DGwS0.js";import"./Icon-D6KSD6Kq.js";import"./WarningIcon-BQWOCt4d.js";import"./Text-Bq9WZK3A.js";import"./BaseRadioButton.stories-D4QVytFn.js";import"./BaseRadioButton-B2BQ1BEx.js";import"./Title-BhjP--So.js";import"./Card-Dr4nniPA.js";import"./Tag-BlmTMuDi.js";import"./ExpandablePanel-ackAqBF8.js";import"./useAnimatedHeightBetween-DweVHYnF.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-ALM-EHIY.js";import"./Expander-D4NhVtH8.js";import"./ChevronDownIcon-DhQlSIEp.js";import"./ChevronUpIcon-SbaPLVt0.js";import"./ListItem-B-K1vuw4.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
