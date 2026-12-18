import{r as p,j as i}from"./iframe-CipLUe78.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-DUlmvAp4.js";import{CheckboxStory as c}from"./Checkbox.stories-B6Z0hHAR.js";import d from"./Help.stories-BKeow39k.js";import k from"./RadioButton.stories-Cz4-D-qj.js";import{RadioPanel as u}from"./RadioPanel.stories-B85btI4B.js";import{F as g}from"./FieldGroup-CYEID_kf.js";import{C as h}from"./Checkbox-Br3b-RJA.js";import{R as b}from"./RadioPanel-DElORZ1u.js";import{H as x}from"./Help-D_Ub5F_7.js";import{R as C}from"./RadioButton-BxewvAeB.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DCwb1oEb.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-D-uv97f4.js";import"./SlotComponent-C3fi0352.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-B0BvlAQA.js";import"./usePreviousValue-DFQpmI3H.js";import"./Loader-D3_kGkvv.js";import"./useDelayedRender-DX9fsM7m.js";import"./useId-CDFvf00Y.js";import"./Label-DjuFtwdG.js";import"./SupportLabel-De8vvh0z.js";import"./SuccessIcon-BE5CpbGO.js";import"./Icon-DTlPTx5Z.js";import"./WarningIcon-CbxberdV.js";import"./Text-CgWHJ_bz.js";import"./BaseRadioButton.stories-DWYjDoZQ.js";import"./BaseRadioButton-BdhHSPAg.js";import"./Title-BuWA7Swt.js";import"./Card-BmlIkxqT.js";import"./Tag-N5KbJiV2.js";import"./ExpandablePanel-hEooTwzF.js";import"./useAnimatedHeightBetween-18Me426L.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-BNFImNJd.js";import"./Expander-DWmfv6GF.js";import"./ChevronDownIcon-BAZebt3P.js";import"./ChevronUpIcon-ZBpJB9kr.js";import"./ListItem-NBvkGJVD.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
