import{r as p,j as i}from"./iframe-DSYPubRu.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CryBL1eE.js";import{CheckboxStory as c}from"./Checkbox.stories-tKSCJpo-.js";import d from"./Help.stories-BDoap2lw.js";import k from"./RadioButton.stories-Ce9CfScX.js";import{RadioPanel as u}from"./RadioPanel.stories-OzX8SToA.js";import{F as g}from"./FieldGroup-YVUXexJ1.js";import{C as h}from"./Checkbox-DSJg_SmB.js";import{R as b}from"./RadioPanel-BXXw7_3d.js";import{H as x}from"./Help-BsGK8qqY.js";import{R as C}from"./RadioButton-DW8kWjAP.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BRXezNka.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-Cnm1xVdf.js";import"./SlotComponent-BorOVOBi.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Hf9hgPmr.js";import"./usePreviousValue-CGL4saFY.js";import"./Loader-CeUhm5jD.js";import"./useDelayedRender-_5y4CVyA.js";import"./useId--43BimtN.js";import"./Label-C_vaRMui.js";import"./SupportLabel-3lBixeS8.js";import"./SuccessIcon-Dj_hjAk2.js";import"./Icon-CwZW3nzd.js";import"./WarningIcon-D_OqjbBV.js";import"./Text-C-TZiXot.js";import"./BaseRadioButton.stories-DOTrcwuB.js";import"./BaseRadioButton-CD1Rn8xL.js";import"./Title-FsjaKwEF.js";import"./Card-ahdKkcIa.js";import"./Tag-Bz-pLzaK.js";import"./ExpandablePanel-DWVq9dwm.js";import"./useAnimatedHeightBetween-M_wTFLNe.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-DpP6p6yF.js";import"./Expander-Jr5GIm_H.js";import"./ChevronDownIcon-vGzhe5p4.js";import"./ChevronUpIcon-BzDijlF_.js";import"./ListItem-jAoTKxsx.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
