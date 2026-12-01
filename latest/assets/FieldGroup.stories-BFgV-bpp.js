import{r as p,j as i}from"./iframe-BycA62jZ.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CCwjiU14.js";import{CheckboxStory as c}from"./Checkbox.stories-Dz8N0CE0.js";import d from"./Help.stories-BncPQ7ht.js";import k from"./RadioButton.stories-GA_wnMFl.js";import{RadioPanel as u}from"./RadioPanel.stories-Cog0Dzis.js";import{F as g}from"./FieldGroup-DB0W-s1h.js";import{C as h}from"./Checkbox-C2vm9vNI.js";import{R as b}from"./RadioPanel-FCezCXG_.js";import{H as x}from"./Help-PSDrpMhB.js";import{R as C}from"./RadioButton-D6bgeYwf.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-425ycujG.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex--RE6AQKz.js";import"./SlotComponent-B-MxURJY.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Cm2jAu7d.js";import"./usePreviousValue-CtaKPemB.js";import"./Loader-vtZVKdbE.js";import"./useDelayedRender-JoLak-mJ.js";import"./useId-C-Ix0b3a.js";import"./Label-mHBSG8-o.js";import"./SupportLabel-BflLq1kW.js";import"./SuccessIcon-D2x1CmNX.js";import"./Icon-BdGHbf-T.js";import"./WarningIcon-CsLSGo7b.js";import"./Text-rDRVm7d-.js";import"./BaseRadioButton.stories-PUJV4yvU.js";import"./BaseRadioButton-xlMWEiew.js";import"./Title-H0mrWN61.js";import"./Card-CmoZrW1x.js";import"./Tag-DYQq7Nrn.js";import"./ExpandablePanel-Dr8BPy4N.js";import"./useAnimatedHeightBetween-Dq-hKPh_.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-mBt0MtPX.js";import"./Expander-Q96VNyXJ.js";import"./ChevronUpIcon-DEWOqZRH.js";import"./ListItem-CaNomirT.js";const ie={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},se=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
