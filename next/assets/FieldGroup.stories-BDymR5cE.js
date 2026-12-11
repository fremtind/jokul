import{r as p,j as s}from"./iframe-BQTPJMBF.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-BQuLMC1R.js";import{CheckboxStory as c}from"./Checkbox.stories-BLoyBBHS.js";import k from"./Help.stories-De7IboGB.js";import u from"./RadioButton.stories-CVPoJDzl.js";import{RadioPanel as g}from"./RadioPanel.stories-BlFj1Mrr.js";import{F as h}from"./FieldGroup-BiV5BgN3.js";import{C as b}from"./Checkbox-CAvJeoEo.js";import{R as x}from"./RadioPanel-B1eHIQX3.js";import{H as C}from"./Help-PP1-YMZ2.js";import{R as G}from"./RadioButton-B1B0_Avr.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BbIFqEqo.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-lv3fhyk2.js";import"./SlotComponent-BPakXzbr.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Cq6ZgwPj.js";import"./usePreviousValue-kuAcKZFW.js";import"./Loader-CE66xeL8.js";import"./useDelayedRender-BajIY6pP.js";import"./useId-DKGmFpLO.js";import"./Label-oJBNrgmF.js";import"./SupportLabel-CQL4KZ5w.js";import"./SuccessIcon-DOKNYlSo.js";import"./Icon-VqzHpdBX.js";import"./WarningIcon-mpl-mJF2.js";import"./Text-XqJPLgiq.js";import"./BaseRadioButton.stories-D-JBY6Qd.js";import"./BaseRadioButton-BywV8uz0.js";import"./Title-DIwEjEYF.js";import"./Card-BUUDNLeW.js";import"./Tag-3oqivJlm.js";import"./ExpandablePanel-B1OcYCs4.js";import"./useAnimatedHeightBetween-CcreZkFI.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CT4s-Gn5.js";import"./Expander-D-0FiYIo.js";import"./ChevronDownIcon-1d0z_WV5.js";import"./ChevronUpIcon-BaiMwWmJ.js";import"./ListItem-6gWpKAO7.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
