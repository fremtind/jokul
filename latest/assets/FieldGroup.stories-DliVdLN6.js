import{r as p,j as i}from"./iframe-4P-qDriL.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-djlfMxHa.js";import{CheckboxStory as c}from"./Checkbox.stories-QONSk0D7.js";import d from"./Help.stories-DieOGPOy.js";import k from"./RadioButton.stories-DWWw4H1V.js";import{RadioPanel as u}from"./RadioPanel.stories-DBPJUWFx.js";import{F as g}from"./FieldGroup-D16-7yX6.js";import{C as h}from"./Checkbox-BC6tavWb.js";import{R as b}from"./RadioPanel-D1J20sz5.js";import{H as x}from"./Help-Cvlml6T2.js";import{R as C}from"./RadioButton-Dmz_u0LE.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DwLNh8Dz.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-Bf_jZOdH.js";import"./SlotComponent-6IwtipUX.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DNG4-Ebq.js";import"./usePreviousValue-BELNlzZO.js";import"./Loader-T38DoAi8.js";import"./useDelayedRender-CJobwalo.js";import"./useId-iy_x7gLb.js";import"./Label-CkW7PVgF.js";import"./SupportLabel-S_MhSu28.js";import"./SuccessIcon-nnEAwjVu.js";import"./Icon-fTgqOnvW.js";import"./WarningIcon-CKSORCfm.js";import"./Text-B-qUkVBl.js";import"./BaseRadioButton.stories-CjxzxeIi.js";import"./BaseRadioButton-BEIuh0Yo.js";import"./Title-BKwrIJ09.js";import"./Card-DoeHOB2T.js";import"./Tag-DEDQTzw_.js";import"./ExpandablePanel-DBjSIuMP.js";import"./useAnimatedHeightBetween-CkTm-q9Q.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-Bl_hQ8vV.js";import"./Expander-0oty1Nua.js";import"./ChevronUpIcon-vqpZrIfF.js";import"./ListItem-FKgLl3dx.js";const ie={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},se=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};export{r as FieldGroupCheckboxGroup,a as FieldGroupCheckboxPanelGroup,t as FieldGroupRadioPanelGroup,m as GroupWithTooltip,o as RadioGroup,se as __namedExportsOrder,ie as default};
