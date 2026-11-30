import{r as p,j as s}from"./iframe-CcalYuZP.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-JtUXW4BM.js";import{CheckboxStory as c}from"./Checkbox.stories-DfIqa7id.js";import k from"./Help.stories-CykKfFnp.js";import u from"./RadioButton.stories-BQYN-Pf2.js";import{RadioPanel as g}from"./RadioPanel.stories-4W6dfbS_.js";import{F as h}from"./FieldGroup-CqqpECIs.js";import{C as b}from"./Checkbox-Cri9GWz0.js";import{R as x}from"./RadioPanel-CPjr9u6V.js";import{H as C}from"./Help-BDYiFDFT.js";import{R as G}from"./RadioButton-CcvLA3zQ.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-Cx568rMC.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-DBQv25Gw.js";import"./SlotComponent-DGFLbmiL.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BZjdkXKw.js";import"./usePreviousValue-DHEs86fv.js";import"./Loader-D8IQrPX4.js";import"./useDelayedRender-CfQJHcdv.js";import"./useId-2tDGMHAt.js";import"./Label-BGcLumlC.js";import"./SupportLabel-CL9fCbQO.js";import"./SuccessIcon-CPq6LXhH.js";import"./Icon-DsQ26Ad6.js";import"./WarningIcon-BDsBXKwy.js";import"./Text-CwNxkGy4.js";import"./BaseRadioButton.stories-DY7n-S6K.js";import"./BaseRadioButton-ycPPocKH.js";import"./Title-Cghjjcx2.js";import"./Card-iUfvbMMw.js";import"./Tag-BpykSqty.js";import"./ExpandablePanel-jyDWpgLc.js";import"./useAnimatedHeightBetween-7S5wjPfT.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-EDHMz7oN.js";import"./Expander-DGhHe_JI.js";import"./ChevronDownIcon-BLUi7Jq9.js";import"./ChevronUpIcon-C29M4Qe-.js";import"./ListItem-C1_LMg7T.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
