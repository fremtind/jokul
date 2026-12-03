import{r as p,j as i}from"./iframe-s1MgPqTh.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-V2zDCAQo.js";import{CheckboxStory as c}from"./Checkbox.stories--P6aGZ25.js";import d from"./Help.stories-nBlCob-c.js";import k from"./RadioButton.stories-DPeN6_wm.js";import{RadioPanel as u}from"./RadioPanel.stories-DhVgIS_j.js";import{F as g}from"./FieldGroup-BEVnSyQE.js";import{C as h}from"./Checkbox-DJmPuv-m.js";import{R as b}from"./RadioPanel-D5Ac6agi.js";import{H as x}from"./Help-CTBCrwnI.js";import{R as C}from"./RadioButton-XqSoFgpm.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-Del4AYU4.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-B7xbCmPE.js";import"./SlotComponent-CpK1mhyP.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Brsak0jm.js";import"./usePreviousValue-BgE6VtA2.js";import"./Loader-BoRi0Kzr.js";import"./useDelayedRender-Ctcq2wNp.js";import"./useId-CjTpAEDh.js";import"./Label-B5VDkkhu.js";import"./SupportLabel--DRSBy7a.js";import"./SuccessIcon-Bzg023PX.js";import"./Icon-BwWEFhdC.js";import"./WarningIcon-CP620eNR.js";import"./Text-Ddj3Qza7.js";import"./BaseRadioButton.stories-67xj_7a6.js";import"./BaseRadioButton-zZNCA03x.js";import"./Title-N4LfSgxd.js";import"./Card-s_G69jfl.js";import"./Tag-oDSxvip0.js";import"./ExpandablePanel--7ervDvk.js";import"./useAnimatedHeightBetween-CyKuYaws.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-Bi6xkqCt.js";import"./Expander-wUVsl_eu.js";import"./ChevronDownIcon-fn-tl1X9.js";import"./ChevronUpIcon-Cu6Np8-d.js";import"./ListItem-CwwuDUWb.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
