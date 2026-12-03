import{r as p,j as i}from"./iframe-CorpdaCC.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-DAFC4BXg.js";import{CheckboxStory as c}from"./Checkbox.stories-BVtNNIZc.js";import d from"./Help.stories-iUM5Xi2s.js";import k from"./RadioButton.stories-DHeWdU3e.js";import{RadioPanel as u}from"./RadioPanel.stories-DJBBlqaj.js";import{F as g}from"./FieldGroup-DEGveWOx.js";import{C as h}from"./Checkbox-DqgRDvCU.js";import{R as b}from"./RadioPanel-DMysXppw.js";import{H as x}from"./Help-D5aF5Mdo.js";import{R as C}from"./RadioButton-Bgpy1MYi.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-hZcUaRQu.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-Ca_KsSOe.js";import"./SlotComponent-AxztCxhp.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BCDS6Nw3.js";import"./usePreviousValue-k7dGxwls.js";import"./Loader-8aNs-6SM.js";import"./useDelayedRender-BEelHP3g.js";import"./useId-BqGhreJw.js";import"./Label-CDSByPBX.js";import"./SupportLabel-B61nwjSf.js";import"./SuccessIcon-DQ5R72ef.js";import"./Icon-BZQGV1OK.js";import"./WarningIcon-CiEKA3fv.js";import"./Text-By9pIyyd.js";import"./BaseRadioButton.stories-DCkcepPQ.js";import"./BaseRadioButton-BDKO2ogr.js";import"./Title-BPShyFHS.js";import"./Card-CKV4-rth.js";import"./Tag-BdKLBkCU.js";import"./ExpandablePanel-Mznm04gY.js";import"./useAnimatedHeightBetween-BFuQExK5.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-D6qAPJIs.js";import"./Expander-DFqBsfzg.js";import"./ChevronDownIcon-CTp-SmYS.js";import"./ChevronUpIcon-vJlLLbwx.js";import"./ListItem-CdEyuSiP.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Field Group med tooltip",
  args: {
    tooltip: <Help {...HelpStories.args} />
  }
}`,...m.parameters?.docs?.source}}};export{r as FieldGroupCheckboxGroup,a as FieldGroupCheckboxPanelGroup,t as FieldGroupRadioPanelGroup,m as GroupWithTooltip,o as RadioGroup,le as __namedExportsOrder,se as default};
