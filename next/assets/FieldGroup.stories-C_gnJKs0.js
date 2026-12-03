import{r as p,j as s}from"./iframe-C0ppNhZ6.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-DDy3FZm5.js";import{CheckboxStory as c}from"./Checkbox.stories-CPyoq5y2.js";import k from"./Help.stories-C57PHo2O.js";import u from"./RadioButton.stories-rq5aT_1o.js";import{RadioPanel as g}from"./RadioPanel.stories-Dmnnw-vi.js";import{F as h}from"./FieldGroup-BBu4P6NJ.js";import{C as b}from"./Checkbox-B5gDMU8v.js";import{R as x}from"./RadioPanel-CcPE6Jpg.js";import{H as C}from"./Help-DQ7yDmog.js";import{R as G}from"./RadioButton-DOjIzqYY.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CCELfQdE.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-DK-HI7cp.js";import"./SlotComponent-DHPVpXmp.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-PPezMFcp.js";import"./usePreviousValue-BN-6Zw0T.js";import"./Loader-Buqstalc.js";import"./useDelayedRender-812_iaWA.js";import"./useId-BOsN4UIl.js";import"./Label-8tfgJSLn.js";import"./SupportLabel-C3t-mmVP.js";import"./SuccessIcon-D9nSaGmd.js";import"./Icon-BdDqW2Ir.js";import"./WarningIcon-BFsj5Z3e.js";import"./Text-wNmUcpaI.js";import"./BaseRadioButton.stories-DBot4sNF.js";import"./BaseRadioButton-BbCzIzM2.js";import"./Title-CRiPY_Uq.js";import"./Card-Dpcoph4P.js";import"./Tag-NNeM4a5g.js";import"./ExpandablePanel-Dh9zlh2E.js";import"./useAnimatedHeightBetween-Cb4HXHnV.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DOri5Jfv.js";import"./Expander-Bx8I_6Mq.js";import"./ChevronDownIcon-BLoM88La.js";import"./ChevronUpIcon-DwyWoycM.js";import"./ListItem-B06QXzq8.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
