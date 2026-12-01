import{r as p,j as s}from"./iframe-fnZ50i1F.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-BewTlWLU.js";import{CheckboxStory as c}from"./Checkbox.stories-BAtTPDnY.js";import k from"./Help.stories-TdeMvYzq.js";import u from"./RadioButton.stories-CC5NNCqa.js";import{RadioPanel as g}from"./RadioPanel.stories-tLE9BrhF.js";import{F as h}from"./FieldGroup-Bzgp48M1.js";import{C as b}from"./Checkbox-O6ERKM0W.js";import{R as x}from"./RadioPanel-blnorX-e.js";import{H as C}from"./Help-C4lOrNJd.js";import{R as G}from"./RadioButton-D6bX6R4Q.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CEWBMkCP.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-u1-NVKxH.js";import"./SlotComponent-BBuXaqn9.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CL4DK7lw.js";import"./usePreviousValue-INyn2PFk.js";import"./Loader-DqGCSl4s.js";import"./useDelayedRender-VOi54AR8.js";import"./useId-3rrkZSvo.js";import"./Label-DghAXzOC.js";import"./SupportLabel-gCTgbKAf.js";import"./SuccessIcon-D03NU5YH.js";import"./Icon-DvPNqlFL.js";import"./WarningIcon-B-XAEbvw.js";import"./Text-fOM3V6NR.js";import"./BaseRadioButton.stories-KLnIQa4E.js";import"./BaseRadioButton-B3e5C-ZY.js";import"./Title-CGkiuVB8.js";import"./Card-BQ6IRIRj.js";import"./Tag-CqRr5TL_.js";import"./ExpandablePanel-Dfrslfjs.js";import"./useAnimatedHeightBetween-Bn7MMo3o.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-C1vi-sY_.js";import"./Expander-BIWTxiJp.js";import"./ChevronDownIcon-BpBC2bGL.js";import"./ChevronUpIcon-B9L8xx9B.js";import"./ListItem-CG2VRnXK.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
