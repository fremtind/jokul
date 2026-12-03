import{r as p,j as s}from"./iframe-Cv9Vd7Wl.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-DVatnI45.js";import{CheckboxStory as c}from"./Checkbox.stories-QNBncx7W.js";import k from"./Help.stories-BFkM1nRW.js";import u from"./RadioButton.stories-0clU7xaB.js";import{RadioPanel as g}from"./RadioPanel.stories-CToCvSmd.js";import{F as h}from"./FieldGroup-DLVu0m64.js";import{C as b}from"./Checkbox-BIaPx-WZ.js";import{R as x}from"./RadioPanel-CnWorL7V.js";import{H as C}from"./Help-BKRkYeDr.js";import{R as G}from"./RadioButton-7Z27aT7b.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-Clz2gl1W.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-D1vTJsDT.js";import"./SlotComponent-BYrG0Tpp.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DRwZVbTZ.js";import"./usePreviousValue--LQr6D9T.js";import"./Loader-DFgTBz-L.js";import"./useDelayedRender-CeEN8CT0.js";import"./useId-B1O6FhNy.js";import"./Label-eptiOZhO.js";import"./SupportLabel-DiYF5Mxu.js";import"./SuccessIcon-DHs7xevY.js";import"./Icon-ByPxlj2m.js";import"./WarningIcon-IjBoudH6.js";import"./Text-DOpGle9T.js";import"./BaseRadioButton.stories-CyI8hQN8.js";import"./BaseRadioButton-BRkNbGok.js";import"./Title-D0WLAuhJ.js";import"./Card-_d_rCKq7.js";import"./Tag-D1UJnsTp.js";import"./ExpandablePanel-Dsi2T41V.js";import"./useAnimatedHeightBetween-Bagsj9_6.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-dSBvNq3g.js";import"./Expander-DjSTi2NR.js";import"./ChevronDownIcon-BA8YrT_W.js";import"./ChevronUpIcon-B1AWJdFN.js";import"./ListItem-BaibULsA.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
