import{r as p,j as s}from"./iframe-i81yKlC2.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-zZVDHxN8.js";import{CheckboxStory as c}from"./Checkbox.stories-C4yqtyS9.js";import k from"./Help.stories-B5mkmaZ8.js";import u from"./RadioButton.stories-BHfOhf-P.js";import{RadioPanel as g}from"./RadioPanel.stories-Dmjwgrhk.js";import{F as h}from"./FieldGroup-t11mTvnq.js";import{C as b}from"./Checkbox-7BkdZ15E.js";import{R as x}from"./RadioPanel-QDacGVOE.js";import{H as C}from"./Help-yxhURVWW.js";import{R as G}from"./RadioButton-W2dSyNLm.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-D1ufphBr.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-7PMsG0rF.js";import"./SlotComponent-ByhtWtW2.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DRMTin-R.js";import"./usePreviousValue-BgLA1ERN.js";import"./Loader-DGIACoNV.js";import"./useDelayedRender-zNSvPDWj.js";import"./useId-BoLeApFb.js";import"./Label-zGIfaUvV.js";import"./SupportLabel-DG01ls34.js";import"./SuccessIcon-CqE9wVEW.js";import"./Icon-DfYKRBYX.js";import"./WarningIcon-JAT1qJsl.js";import"./Text-CZ4zmD7r.js";import"./BaseRadioButton.stories-BQVcBjDt.js";import"./BaseRadioButton-DIlqrch1.js";import"./Title-BAdKkT26.js";import"./Card-DzcoWvos.js";import"./Tag-CSM6FR7H.js";import"./ExpandablePanel-Cni5klCG.js";import"./useAnimatedHeightBetween-BfsT4DXF.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DNKZpvIV.js";import"./Expander-Dbz9VdDU.js";import"./ChevronDownIcon-r_Kkm8Di.js";import"./ChevronUpIcon-gw5StmYm.js";import"./ListItem-CZsSquy1.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
