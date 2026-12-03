import{r as p,j as i}from"./iframe-lt9JbhiA.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-dWuxj7Ut.js";import{CheckboxStory as c}from"./Checkbox.stories-CFBLu9HH.js";import d from"./Help.stories-BQRPsoBk.js";import k from"./RadioButton.stories-B5ro-H4m.js";import{RadioPanel as u}from"./RadioPanel.stories-B-VtwJ8z.js";import{F as g}from"./FieldGroup-DAZkwGM0.js";import{C as h}from"./Checkbox-DsU0avv-.js";import{R as b}from"./RadioPanel-CvEZj8sZ.js";import{H as x}from"./Help-S4Nyp6PZ.js";import{R as C}from"./RadioButton-DiTCeJlx.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CzEnt19E.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-Db4mGdIM.js";import"./SlotComponent-BCbMZkRw.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CVGydUOx.js";import"./usePreviousValue-ByrbdZM6.js";import"./Loader-DAN3M2rK.js";import"./useDelayedRender-CO5Nfffn.js";import"./useId-B4oa2NVN.js";import"./Label-6OxmZLXT.js";import"./SupportLabel-D7eMOZO5.js";import"./SuccessIcon-Ba-57kCC.js";import"./Icon-f_BmYGBY.js";import"./WarningIcon-BNlSyI_9.js";import"./Text-BPSPKRzm.js";import"./BaseRadioButton.stories-FJEsursa.js";import"./BaseRadioButton-CdRsyWB6.js";import"./Title-a1x4Ncdw.js";import"./Card-C_ufRspr.js";import"./Tag-oNMCUTB8.js";import"./ExpandablePanel-DuzQAzCr.js";import"./useAnimatedHeightBetween-Cl_31t3E.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-kaU2Nsjj.js";import"./Expander-4_LTzDGt.js";import"./ChevronDownIcon-amVL9K1K.js";import"./ChevronUpIcon-BlfCzaGv.js";import"./ListItem-D0kgJ0SM.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
