import{r as p,j as i}from"./iframe-CQzcm934.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-JmvWjmNa.js";import{CheckboxStory as c}from"./Checkbox.stories-D1h15M7M.js";import d from"./Help.stories-dgWyDhk0.js";import k from"./RadioButton.stories-Bw-CfuL9.js";import{RadioPanel as u}from"./RadioPanel.stories-ZpjOETzy.js";import{F as g}from"./FieldGroup-BaF6sVlI.js";import{C as h}from"./Checkbox-DLE95WAe.js";import{R as b}from"./RadioPanel-ByWK43_-.js";import{H as x}from"./Help-C4_1v8tm.js";import{R as C}from"./RadioButton-DDJZNj6-.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-D2B1ouJr.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-DSb7w8Cj.js";import"./SlotComponent-BEtuQndL.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-C1ufUczL.js";import"./usePreviousValue-z2Nn5HVz.js";import"./Loader-DQez8WcL.js";import"./useDelayedRender-XMiPfgJL.js";import"./useId-DV_jijwk.js";import"./Label-CbwhYCaY.js";import"./SupportLabel-DkozV9hb.js";import"./SuccessIcon-BrGfTwd9.js";import"./Icon-BoB36M18.js";import"./WarningIcon-nKPnNkEL.js";import"./BaseRadioButton.stories-COlKMSkb.js";import"./BaseRadioButton-DHLzHnQt.js";import"./Title-BlwgNYLx.js";import"./Card-CAmbeGoN.js";import"./Text-DbIcT6a0.js";import"./Tag-CvPlFKtE.js";import"./ExpandablePanel-BUxMfabT.js";import"./useAnimatedHeightBetween-Dw_eb15_.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DL-kQaM2.js";import"./Expander-ByStyy3A.js";import"./ChevronUpIcon-BmsCAQU_.js";import"./ListItem-Cqg3WCo6.js";const ie={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},se=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
