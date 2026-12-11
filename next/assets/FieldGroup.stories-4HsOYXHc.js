import{r as p,j as s}from"./iframe-DG0w0f3G.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-CuEM8K-d.js";import{CheckboxStory as c}from"./Checkbox.stories-DfDwoeuO.js";import k from"./Help.stories-DFiphcdH.js";import u from"./RadioButton.stories-DRTrTEvd.js";import{RadioPanel as g}from"./RadioPanel.stories-r0sESzal.js";import{F as h}from"./FieldGroup-DnPlzVvc.js";import{C as b}from"./Checkbox-NRQNZpQQ.js";import{R as x}from"./RadioPanel-B5muOEOS.js";import{H as C}from"./Help-ZO0UMIrr.js";import{R as G}from"./RadioButton-B8LNNC54.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DKYqf-O9.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-BGHujLii.js";import"./SlotComponent-Dfo-V-xw.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CBB5oSJC.js";import"./usePreviousValue-CUVxkCTf.js";import"./Loader-FOrEWvdn.js";import"./useDelayedRender-DE1wE9zn.js";import"./useId-D41KFAro.js";import"./Label-DEzeDpvZ.js";import"./SupportLabel-D7nQsSIn.js";import"./SuccessIcon-DB2Fhxiz.js";import"./Icon-Cf_PFgko.js";import"./WarningIcon-CiQHQmoU.js";import"./Text-Cue4a1q4.js";import"./BaseRadioButton.stories-CaxUGg1o.js";import"./BaseRadioButton-rB_ObB9z.js";import"./Title-Ci84Zw27.js";import"./Card-BuvoUz7h.js";import"./Tag-i9Os6QnL.js";import"./ExpandablePanel-CdmQmwjZ.js";import"./useAnimatedHeightBetween-C7t72C_S.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CuGTyEJ6.js";import"./Expander-Cp_dDLMb.js";import"./ChevronDownIcon-CvEUAwU2.js";import"./ChevronUpIcon-C9UfQmc8.js";import"./ListItem-BDQDjZeo.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
