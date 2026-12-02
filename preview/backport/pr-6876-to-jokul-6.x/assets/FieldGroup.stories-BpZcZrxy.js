import{r as p,j as i}from"./iframe-DsgYrtp1.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CqZUzHhp.js";import{CheckboxStory as c}from"./Checkbox.stories-C5pJLjEp.js";import d from"./Help.stories-BQNOTTUb.js";import k from"./RadioButton.stories-TBBlEFfL.js";import{RadioPanel as u}from"./RadioPanel.stories-gSHK2Cmh.js";import{F as g}from"./FieldGroup-6MOgbgzw.js";import{C as h}from"./Checkbox-C2wbbl5u.js";import{R as b}from"./RadioPanel-B6D7YiFF.js";import{H as x}from"./Help-DXyJRGO_.js";import{R as C}from"./RadioButton-BvE4_AdR.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-ClicAG1Z.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-D3k7Zco4.js";import"./SlotComponent-0CBXze3E.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-igYBwQzg.js";import"./usePreviousValue-BsNC7mXN.js";import"./Loader-vHAthI_F.js";import"./useDelayedRender-CjIm7g_W.js";import"./useId-uNzbtpGZ.js";import"./Label-D02YYXm5.js";import"./SupportLabel-DY7FCe75.js";import"./SuccessIcon-Be1_8Msh.js";import"./Icon-BsezetGY.js";import"./WarningIcon-B-LsZHo7.js";import"./Text-D2WfF3RT.js";import"./BaseRadioButton.stories-C76THbYm.js";import"./BaseRadioButton-Dx4tCL5O.js";import"./Title-BFGKyHEK.js";import"./Card-DHbW0ziX.js";import"./Tag-CPIAvyhK.js";import"./ExpandablePanel-Bt_06BP1.js";import"./useAnimatedHeightBetween-DK3E8NCw.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DBBtaDet.js";import"./Expander-4hraINOJ.js";import"./ChevronDownIcon-DxhaaUMt.js";import"./ChevronUpIcon-_LCzchk1.js";import"./ListItem-CWbDfZlx.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
