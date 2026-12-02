import{r as p,j as s}from"./iframe-lGiabEiq.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-CH9SSJpw.js";import{CheckboxStory as c}from"./Checkbox.stories-B3Ga0cMy.js";import k from"./Help.stories-vW1Q4onG.js";import u from"./RadioButton.stories-BqeknBNE.js";import{RadioPanel as g}from"./RadioPanel.stories-BDQdnmsl.js";import{F as h}from"./FieldGroup-BRuBr7wN.js";import{C as b}from"./Checkbox-DamXnTdr.js";import{R as x}from"./RadioPanel-BdHVxRCX.js";import{H as C}from"./Help-Dqvp6C0h.js";import{R as G}from"./RadioButton-Dah88XRD.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-C155_ow4.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-CfK3TKvb.js";import"./SlotComponent-uut0xH5A.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-XccBf3iA.js";import"./usePreviousValue-D7CDVmRi.js";import"./Loader-doYpy7na.js";import"./useDelayedRender-bLpU658X.js";import"./useId-PvWl-e9x.js";import"./Label-CBRWPRO3.js";import"./SupportLabel-C2YNyIbj.js";import"./SuccessIcon-BgwPo6V8.js";import"./Icon-CUswCI1B.js";import"./WarningIcon-BctV25we.js";import"./Text-BMn5TzHE.js";import"./BaseRadioButton.stories-CrwTAyoA.js";import"./BaseRadioButton-Ds2Pur2a.js";import"./Title-qfUWIvXq.js";import"./Card-ssn-Y6cy.js";import"./Tag-BCeF4kGN.js";import"./ExpandablePanel-C0NNHK6E.js";import"./useAnimatedHeightBetween-B6rmqUfs.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CfrXYuOG.js";import"./Expander-aswlGD7z.js";import"./ChevronDownIcon-DO1N7Hlo.js";import"./ChevronUpIcon-8tjgoHeP.js";import"./ListItem-Do4bVszS.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
