import{r as p,j as i}from"./iframe-Cwi4hXIb.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-D30FDHUo.js";import{CheckboxStory as c}from"./Checkbox.stories-BxCQwmwv.js";import d from"./Help.stories-Dp2OWU1O.js";import k from"./RadioButton.stories-DeHL3Nl_.js";import{RadioPanel as u}from"./RadioPanel.stories-CXGn2p4h.js";import{F as g}from"./FieldGroup-D8iGune7.js";import{C as h}from"./Checkbox-DA_aRNgU.js";import{R as b}from"./RadioPanel-xLQyhYIJ.js";import{H as x}from"./Help-gLveueBg.js";import{R as C}from"./RadioButton-C5tfb1Da.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BylDXdwJ.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-ezDGHFQW.js";import"./SlotComponent-BpESg6i_.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Berz9UGx.js";import"./usePreviousValue-DxOnrS4h.js";import"./Loader-Bw27Amyp.js";import"./useDelayedRender-CflirKtQ.js";import"./useId-DxXxjXmr.js";import"./Label-D-4wKQPN.js";import"./SupportLabel-D0bJQxkz.js";import"./SuccessIcon-CijVE-X-.js";import"./Icon-gjvFqN6j.js";import"./WarningIcon-B_MMgLlL.js";import"./Text-D44_cOY8.js";import"./BaseRadioButton.stories-xDVB86gr.js";import"./BaseRadioButton-wGsu5f7H.js";import"./Title-B-7d6TpV.js";import"./Card-_ET6iWVU.js";import"./Tag-C-7w7YRp.js";import"./ExpandablePanel-CLhkphxx.js";import"./useAnimatedHeightBetween-CteN9oYN.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-Byhhqmfq.js";import"./Expander-BIyWmVmT.js";import"./ChevronDownIcon-B-ef8WoF.js";import"./ChevronUpIcon-COCC-ePY.js";import"./ListItem-B31PTVtO.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
