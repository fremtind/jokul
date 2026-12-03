import{r as p,j as s}from"./iframe-FW1GGYsx.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-D423Z3O3.js";import{CheckboxStory as c}from"./Checkbox.stories-DXjCFaqY.js";import k from"./Help.stories-DpaMSFi3.js";import u from"./RadioButton.stories-DTYZa5YB.js";import{RadioPanel as g}from"./RadioPanel.stories-DQa4xmBG.js";import{F as h}from"./FieldGroup-CPvrXThA.js";import{C as b}from"./Checkbox-U1Id83DU.js";import{R as x}from"./RadioPanel-Dmy2lLae.js";import{H as C}from"./Help-BHO3LXoZ.js";import{R as G}from"./RadioButton-BZnb8c0T.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-C7fNAzR-.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-BTBh5j5H.js";import"./SlotComponent-D18n4DWK.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-yA2WH-Oc.js";import"./usePreviousValue-KxNpHNUt.js";import"./Loader-DcLEkRaz.js";import"./useDelayedRender-DSvJCecj.js";import"./useId-DqcLqP_X.js";import"./Label-B9ZbWP_7.js";import"./SupportLabel-Cqtv7qmE.js";import"./SuccessIcon-Cszf-U18.js";import"./Icon-D9QwR5U0.js";import"./WarningIcon-CxhOpQup.js";import"./Text-DHWzn__2.js";import"./BaseRadioButton.stories-CWca9g7s.js";import"./BaseRadioButton-CXbLD14C.js";import"./Title-DeaEw7Tx.js";import"./Card-CsDilEZR.js";import"./Tag-DFTRvxBY.js";import"./ExpandablePanel-CT7P5-K7.js";import"./useAnimatedHeightBetween-bsS797ya.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DFRVh8fd.js";import"./Expander-CFRb5Ctf.js";import"./ChevronDownIcon-Dmr9-N-g.js";import"./ChevronUpIcon-sZVcPa2I.js";import"./ListItem-C2ynvMQz.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
