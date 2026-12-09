import{r as p,j as s}from"./iframe-CudKuZJp.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-BBWYylTp.js";import{CheckboxStory as c}from"./Checkbox.stories-bnUiExEb.js";import k from"./Help.stories-CswOBZQn.js";import u from"./RadioButton.stories-BTxPc-mi.js";import{RadioPanel as g}from"./RadioPanel.stories-Ba_l5e3s.js";import{F as h}from"./FieldGroup-iwktKabc.js";import{C as b}from"./Checkbox-Bw1YlKoK.js";import{R as x}from"./RadioPanel-CYWFrG2M.js";import{H as C}from"./Help-C3R18nHf.js";import{R as G}from"./RadioButton-Cr9TEFKF.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CbczqVO1.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-Bj_b6qre.js";import"./SlotComponent-BxqpgkYQ.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DnXJs-Lf.js";import"./usePreviousValue-B7mc6dKa.js";import"./Loader-BsFh-78G.js";import"./useDelayedRender-ChLRaaS5.js";import"./useId-g2xo4zEd.js";import"./Label-siFiHQmd.js";import"./SupportLabel-Dp2GLMF2.js";import"./SuccessIcon-B9xzo5O8.js";import"./Icon-Bcuky51s.js";import"./WarningIcon-BYOl22M5.js";import"./Text-CceV43kz.js";import"./BaseRadioButton.stories-C2-tahZG.js";import"./BaseRadioButton-Dpm22rON.js";import"./Title-DRShODH0.js";import"./Card-SloQFhOg.js";import"./Tag-CTUljaRC.js";import"./ExpandablePanel-rJpBQ_PI.js";import"./useAnimatedHeightBetween-BNrJ4U9V.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DKkY7N_6.js";import"./Expander-C4nsAC0C.js";import"./ChevronDownIcon-DYtIVXJl.js";import"./ChevronUpIcon-BRhfL6Ro.js";import"./ListItem-CzC64WdG.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
