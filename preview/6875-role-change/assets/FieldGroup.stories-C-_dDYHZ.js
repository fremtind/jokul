import{r as p,j as s}from"./iframe-DpVDWQ6D.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-DODu4Si6.js";import{CheckboxStory as c}from"./Checkbox.stories-APhkaJVl.js";import k from"./Help.stories-Bxs_c63h.js";import u from"./RadioButton.stories-BXOVyROO.js";import{RadioPanel as g}from"./RadioPanel.stories-HQ7TwBek.js";import{F as h}from"./FieldGroup-CrhCTEed.js";import{C as b}from"./Checkbox-B5X-wl9I.js";import{R as x}from"./RadioPanel-hZwJj1Fm.js";import{H as C}from"./Help-CNvjuml3.js";import{R as G}from"./RadioButton-Dtrnn1vv.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DBcy34qa.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-DqpjoSHn.js";import"./SlotComponent-CIbiJx14.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-9_4etLZx.js";import"./usePreviousValue-BFtg0Qix.js";import"./Loader-Det2Ipd6.js";import"./useDelayedRender-Cg-e1DXY.js";import"./useId-DrLuzuG8.js";import"./Label-BHuZQwQj.js";import"./SupportLabel-Ca_ywMrG.js";import"./SuccessIcon-DfMY5cmj.js";import"./Icon-DkUzvc-5.js";import"./WarningIcon-BNrGwwl3.js";import"./Text-CWwkZymX.js";import"./BaseRadioButton.stories-D--5RsCz.js";import"./BaseRadioButton-CaSoQ3lA.js";import"./Title-Bk88uqrg.js";import"./Card-DspZ64MC.js";import"./Tag-Dsb6r9xv.js";import"./ExpandablePanel-Dcnj6HXh.js";import"./useAnimatedHeightBetween-BzEm0pXt.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-z7v2gPCZ.js";import"./Expander-D3lgqgAk.js";import"./ChevronDownIcon-BzvNEqsd.js";import"./ChevronUpIcon-BWCoo_hx.js";import"./ListItem-JgxYwv3X.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
