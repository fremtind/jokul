import{r as p,j as i}from"./iframe-_gDG7-59.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CYTyP53n.js";import{CheckboxStory as c}from"./Checkbox.stories-BBbxRXHd.js";import d from"./Help.stories-DtMl-QUg.js";import k from"./RadioButton.stories-DlgE4NmX.js";import{RadioPanel as u}from"./RadioPanel.stories-fLhFKaFW.js";import{F as g}from"./FieldGroup-CG5TOkXJ.js";import{C as h}from"./Checkbox-rwaHULFx.js";import{R as b}from"./RadioPanel-UoyPDk9A.js";import{H as x}from"./Help-Nu99-knZ.js";import{R as C}from"./RadioButton-DTxU4ZUr.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-ClM0HitP.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-Cb3pYflv.js";import"./SlotComponent-XJ4QTmF4.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BiP7icy0.js";import"./usePreviousValue-DXI0PuQv.js";import"./Loader-MSxxKJXF.js";import"./useDelayedRender-BrBLHbsX.js";import"./useId-BGQ-4AhE.js";import"./Label-D11LFxKl.js";import"./SupportLabel-DwI5-Wfl.js";import"./SuccessIcon-CZy8wLN4.js";import"./Icon-B7U4tGdk.js";import"./WarningIcon-C07NTDX7.js";import"./Text-CyJJMzZy.js";import"./BaseRadioButton.stories-DiS1Puem.js";import"./BaseRadioButton-CTErWFqa.js";import"./Title-DPYlXyu2.js";import"./Card-BJcNeFhs.js";import"./Tag-BuTEQ7RD.js";import"./ExpandablePanel-B1Sya7Fu.js";import"./useAnimatedHeightBetween-Jyofaq2q.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-Q4u8sxls.js";import"./Expander-DYJLF3r2.js";import"./ChevronDownIcon-CVrXY6HL.js";import"./ChevronUpIcon-DZ_Ehok5.js";import"./ListItem-DRwirf6y.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
