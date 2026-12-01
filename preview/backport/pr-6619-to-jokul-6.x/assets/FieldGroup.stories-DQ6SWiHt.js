import{r as p,j as i}from"./iframe-uuzNZlWY.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-GFqmhObM.js";import{CheckboxStory as c}from"./Checkbox.stories-BVZf3_sG.js";import d from"./Help.stories-ijKxarnG.js";import k from"./RadioButton.stories-Dq0XecV8.js";import{RadioPanel as u}from"./RadioPanel.stories-DNQtkj3R.js";import{F as g}from"./FieldGroup-WLd8l-qK.js";import{C as h}from"./Checkbox-Cme2U9em.js";import{R as b}from"./RadioPanel-CVVX9b4e.js";import{H as x}from"./Help-wsAqOPY6.js";import{R as C}from"./RadioButton-Duok-A7l.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel--Ms-jBx2.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-CUq07ZaZ.js";import"./SlotComponent-CcwjfQiu.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-8ygLs3ZJ.js";import"./usePreviousValue-BOgQsy0N.js";import"./Loader-CcivPvs1.js";import"./useDelayedRender-Dw27rr8H.js";import"./useId-CUnYO7-q.js";import"./Label-CQxvuERD.js";import"./SupportLabel-CkF1hAJH.js";import"./SuccessIcon-MnGF9-Zx.js";import"./Icon-De_VvefV.js";import"./WarningIcon-Cj3kKYBB.js";import"./BaseRadioButton.stories-hH_O6_zd.js";import"./BaseRadioButton-UH2TYVui.js";import"./Title-oGnHK-1U.js";import"./Card-BF9r8WRt.js";import"./Text-ypZRxk7d.js";import"./Tag-D9jj_mnv.js";import"./ExpandablePanel-CJSeMGUv.js";import"./useAnimatedHeightBetween-DisXJjmo.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-AUJUiVim.js";import"./Expander-DtwWqZzj.js";import"./ChevronUpIcon-DiHF_LoF.js";import"./ListItem-aRHV4MuB.js";const ie={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},se=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
