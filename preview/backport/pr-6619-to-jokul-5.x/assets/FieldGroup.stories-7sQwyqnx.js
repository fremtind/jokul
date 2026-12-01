import{r as p,j as i}from"./iframe-XGqYpd_P.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-DKl5VjJ9.js";import{CheckboxStory as c}from"./Checkbox.stories-DtYFNpth.js";import d from"./Help.stories-Dus21-AG.js";import k from"./RadioButton.stories-BlUpTT7D.js";import{RadioPanel as u}from"./RadioPanel.stories-CeHhgAcY.js";import{F as g}from"./FieldGroup-SLKviGdO.js";import{C as h}from"./Checkbox-DlzzkP5U.js";import{R as b}from"./RadioPanel-D9aWSNZK.js";import{H as x}from"./Help-BV1aCdNe.js";import{R as C}from"./RadioButton-C5sZq3Lp.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BwYqKF7M.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-BwqS8eD5.js";import"./SlotComponent-BoO4Tabg.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-C2oiq_0b.js";import"./usePreviousValue-Cju8b-8-.js";import"./Loader-DNEQPqaj.js";import"./useDelayedRender-BE_5pbiq.js";import"./BaseRadioButton.stories-BJ4Pi8Nt.js";import"./BaseRadioButton-CdHfzn6D.js";import"./useId-D4nxokOS.js";import"./Title-CL4nAX7o.js";import"./Card-D9V7J6fQ.js";import"./Text-Dv-i9jFl.js";import"./Tag-BX8RS651.js";import"./ExpandablePanel-BFSrVTyz.js";import"./useAnimatedHeightBetween-Bgu5DT84.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-DBkJ4a33.js";import"./Expander-DbsAy4xg.js";import"./ChevronDownIcon-j_pl21Ba.js";import"./Icon-wqGNUcIq.js";import"./ChevronUpIcon-YtDO1rIo.js";import"./ListItem-DeEtgegk.js";import"./Label-0pLGpodr.js";import"./SupportLabel-DgRP2Hjv.js";import"./SuccessIcon-CCn-trPa.js";import"./WarningIcon-CmtWpvpt.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
