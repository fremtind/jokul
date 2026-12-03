import{r as p,j as s}from"./iframe-DmxJeuTX.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-lIfQKYuJ.js";import{CheckboxStory as c}from"./Checkbox.stories-DosUa_O-.js";import k from"./Help.stories-8R2tHLyJ.js";import u from"./RadioButton.stories-BSQARDHm.js";import{RadioPanel as g}from"./RadioPanel.stories-CJ7BHz_U.js";import{F as h}from"./FieldGroup-DApt9trW.js";import{C as b}from"./Checkbox-CtoHQxle.js";import{R as x}from"./RadioPanel-Bj_5zHaq.js";import{H as C}from"./Help-DW2v4C1k.js";import{R as G}from"./RadioButton-FI86my2F.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-EEYdG13J.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-0mgOCqwn.js";import"./SlotComponent-C7WolIiA.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-C5NxyNuq.js";import"./usePreviousValue-CDaBuI4V.js";import"./Loader-CGwzNP7h.js";import"./useDelayedRender-BzjpNog1.js";import"./useId-D-fJ_p6p.js";import"./Label-DkG3VPSh.js";import"./SupportLabel-CmU1R_74.js";import"./SuccessIcon-B2ynAg3c.js";import"./Icon-BYMm5sbi.js";import"./WarningIcon-v3PYRe8d.js";import"./Text-B62keQUg.js";import"./BaseRadioButton.stories-D9D1zEMo.js";import"./BaseRadioButton-7CH69OWu.js";import"./Title-De8ONs7o.js";import"./Card-2w1Ipn-h.js";import"./Tag-bkOMoXlP.js";import"./ExpandablePanel-BPcr5L9Q.js";import"./useAnimatedHeightBetween-Cs_eqzTl.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CGtD2OSo.js";import"./Expander-DsAWaBd3.js";import"./ChevronDownIcon-CrmRikQ3.js";import"./ChevronUpIcon-BfIZ85xm.js";import"./ListItem-DD_FN5jR.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
