import{r as p,j as i}from"./iframe-7o7su2BY.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-B63_ZvKO.js";import{CheckboxStory as c}from"./Checkbox.stories-DgvndC18.js";import d from"./Help.stories-COpPvuNk.js";import k from"./RadioButton.stories-ZbO02PAg.js";import{RadioPanel as u}from"./RadioPanel.stories-C1C3IeNR.js";import{F as g}from"./FieldGroup-BoCprydV.js";import{C as h}from"./Checkbox-BfC-q8Zm.js";import{R as b}from"./RadioPanel-DfFP9g-4.js";import{H as x}from"./Help-CeGC6Pcc.js";import{R as C}from"./RadioButton-DCA99TRg.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-3DWMjPY5.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-s0v5gNbZ.js";import"./SlotComponent-BOrF3jtj.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-b-zuPAOy.js";import"./usePreviousValue-DzloCEwG.js";import"./Loader-BQoqfOSS.js";import"./useDelayedRender-eIM3I3i-.js";import"./useId-vXySbI93.js";import"./Label-d2myPY22.js";import"./SupportLabel-Pf65dCj7.js";import"./SuccessIcon-HwF07dmP.js";import"./Icon-qqNrGeU1.js";import"./WarningIcon-CwWQ1-Yz.js";import"./Text-cA8mVNIk.js";import"./BaseRadioButton.stories-kzMYmZ0x.js";import"./BaseRadioButton-RfsM46fM.js";import"./Title-BkV1k8ey.js";import"./Card-BRyA4HOV.js";import"./Tag-Bvgo06J_.js";import"./ExpandablePanel-BxvvjcoJ.js";import"./useAnimatedHeightBetween-SpmeSkTI.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-D_YY1nJi.js";import"./Expander-Dsl2Izmb.js";import"./ChevronDownIcon-CaLFi_VS.js";import"./ChevronUpIcon-BjxQbAq0.js";import"./ListItem-COzQzvd_.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
