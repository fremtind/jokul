import{r as p,j as i}from"./iframe-XdmeVz-M.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-Bm5dXujk.js";import{CheckboxStory as c}from"./Checkbox.stories-D-NiaxZU.js";import d from"./Help.stories-u7pfRHhE.js";import k from"./RadioButton.stories-DDpSRj7Y.js";import{RadioPanel as u}from"./RadioPanel.stories-BhgtCcS2.js";import{F as g}from"./FieldGroup-Biodt6Ij.js";import{C as h}from"./Checkbox-C4sL1b_2.js";import{R as b}from"./RadioPanel-CdyqsY2r.js";import{H as x}from"./Help-CZtOEkZE.js";import{R as C}from"./RadioButton-Bq2aFdnq.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BqinyP-P.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-Lr4Azmkf.js";import"./SlotComponent-h-WOON4r.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-B77pyJK8.js";import"./usePreviousValue-6wVCFcS4.js";import"./Loader-BHei8iDb.js";import"./useDelayedRender-BxQVgc6L.js";import"./useId-Cq78WcAc.js";import"./Label-jGjuWWlL.js";import"./SupportLabel-Ck7nTIbQ.js";import"./SuccessIcon-YLDc8vL2.js";import"./Icon-D2Uciipr.js";import"./WarningIcon-BJdcXWPa.js";import"./Text-Cik6IBkn.js";import"./BaseRadioButton.stories-DPRE06gc.js";import"./BaseRadioButton-BKixWQUt.js";import"./Title-DAv6PXZf.js";import"./Card-BOjOoVA2.js";import"./Tag-DTTdV7UO.js";import"./ExpandablePanel-D-rzI8kI.js";import"./useAnimatedHeightBetween-B8g4Ykm4.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DR4SSaIS.js";import"./Expander-BncunbNM.js";import"./ChevronDownIcon-BoIENir5.js";import"./ChevronUpIcon-C9g-K6nW.js";import"./ListItem-BEz5QO5P.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
