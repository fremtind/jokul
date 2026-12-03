import{r as p,j as s}from"./iframe-BIagDWGk.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-CddJ01nK.js";import{CheckboxStory as c}from"./Checkbox.stories-b2qC56_s.js";import k from"./Help.stories-_KtV4EeR.js";import u from"./RadioButton.stories-B7yJ3QVm.js";import{RadioPanel as g}from"./RadioPanel.stories-DeSjKzCB.js";import{F as h}from"./FieldGroup-BNyt737H.js";import{C as b}from"./Checkbox-CwGwa6-Z.js";import{R as x}from"./RadioPanel-h6a4mZEK.js";import{H as C}from"./Help-D1VlfXzr.js";import{R as G}from"./RadioButton-DrH8X14Y.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-94IK16d7.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-DLb1sd8y.js";import"./SlotComponent-U3_ih8Z2.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CGvxCfEa.js";import"./usePreviousValue-BUAQFwVN.js";import"./Loader-BG8-22hh.js";import"./useDelayedRender-Ct1VM4wA.js";import"./useId-DRfGnCgs.js";import"./Label-DTHzc-6C.js";import"./SupportLabel-BQfJOwLH.js";import"./SuccessIcon-CIYl50S9.js";import"./Icon-DNS-K-t3.js";import"./WarningIcon-kJuxqlLr.js";import"./Text-BkMLQ9wJ.js";import"./BaseRadioButton.stories-DVIvXvaC.js";import"./BaseRadioButton-BT4E0PO5.js";import"./Title-CVVlOF2C.js";import"./Card-B0virIUo.js";import"./Tag-B3fWMQQc.js";import"./ExpandablePanel-Bl2TeY3W.js";import"./useAnimatedHeightBetween-CGCgbGTR.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-qHcxqhMx.js";import"./Expander-BDZnn5Zk.js";import"./ChevronDownIcon-BlE7nqBm.js";import"./ChevronUpIcon-ldqhm2Vx.js";import"./ListItem-CYCGNsa7.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
