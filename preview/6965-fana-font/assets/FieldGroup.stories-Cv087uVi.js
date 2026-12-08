import{r as p,j as s}from"./iframe-BIQhh1ND.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-BqF9spvk.js";import{CheckboxStory as c}from"./Checkbox.stories-Bnz93IWt.js";import k from"./Help.stories-oCdagn8N.js";import u from"./RadioButton.stories-D6ZxfQEg.js";import{RadioPanel as g}from"./RadioPanel.stories-B5hN3rnj.js";import{F as h}from"./FieldGroup-mL9egYGH.js";import{C as b}from"./Checkbox-Baho3NU3.js";import{R as x}from"./RadioPanel-DY_odF98.js";import{H as C}from"./Help-B9pTnfTc.js";import{R as G}from"./RadioButton-DHQ3rJ3T.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BQWBiXBn.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-dvXAkbKQ.js";import"./SlotComponent-BFbF9wIm.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-EnS315jR.js";import"./usePreviousValue-28Cc9V0M.js";import"./Loader-78dFupwc.js";import"./useDelayedRender-DyI-mSc_.js";import"./useId-BoBq3CKI.js";import"./Label-BDYWYexC.js";import"./SupportLabel-Cd3H4XDs.js";import"./SuccessIcon-DttgaJa_.js";import"./Icon-B5rjc-UL.js";import"./WarningIcon-CIMqvirx.js";import"./Text-SBJ78apW.js";import"./BaseRadioButton.stories-NB6LTcIw.js";import"./BaseRadioButton-CLSMFVKD.js";import"./Title-CY80yyt2.js";import"./Card-CrQFfSEk.js";import"./Tag-CLCDb-iI.js";import"./ExpandablePanel-B5FwOilQ.js";import"./useAnimatedHeightBetween--6cukx3z.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DjT38GHR.js";import"./Expander-Dl7LSxuF.js";import"./ChevronDownIcon-BoTs1H-W.js";import"./ChevronUpIcon-DrCo98RN.js";import"./ListItem-VVs18oGA.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
