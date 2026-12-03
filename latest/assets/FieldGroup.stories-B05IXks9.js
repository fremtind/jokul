import{r as p,j as i}from"./iframe-eClWa5VA.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-DOZkV8bn.js";import{CheckboxStory as c}from"./Checkbox.stories-BSJjxKAD.js";import d from"./Help.stories-BDQdK9CQ.js";import k from"./RadioButton.stories-DCnUgmRD.js";import{RadioPanel as u}from"./RadioPanel.stories-laPtYhst.js";import{F as g}from"./FieldGroup-DFdjwVxk.js";import{C as h}from"./Checkbox-C1tMRhLt.js";import{R as b}from"./RadioPanel-d0q3Gzcg.js";import{H as x}from"./Help-CSrMF8MT.js";import{R as C}from"./RadioButton-N3vtpI_6.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-D8Z1c4Mh.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-C6oZmYBy.js";import"./SlotComponent-DXVClrhb.js";import"./mergeRefs-_7lZvp9j.js";import"./Button--5--DzFf.js";import"./usePreviousValue-BqRH5J7l.js";import"./Loader-BG2186qt.js";import"./useDelayedRender-BDmAbQs6.js";import"./useId-ZTU2joRV.js";import"./Label-7dH_4SIi.js";import"./SupportLabel-Cz0WR7vA.js";import"./SuccessIcon-BDjL7ciK.js";import"./Icon-BFYO-QtL.js";import"./WarningIcon-Qr0AWcU0.js";import"./Text-BgpdS3jg.js";import"./BaseRadioButton.stories-CXGu0f4g.js";import"./BaseRadioButton-0v9MMS8b.js";import"./Title-O3peyWPd.js";import"./Card-Cw1otX5l.js";import"./Tag-BRB6iHlI.js";import"./ExpandablePanel-BWlLkr9f.js";import"./useAnimatedHeightBetween-B8L12kiY.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-BDLBsCHb.js";import"./Expander-CEww6-tL.js";import"./ChevronDownIcon-DCBIFAQm.js";import"./ChevronUpIcon-rFsNc_EV.js";import"./ListItem-Bsk5753V.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
