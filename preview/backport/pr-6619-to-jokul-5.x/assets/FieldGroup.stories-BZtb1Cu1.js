import{r as p,j as i}from"./iframe-CRjjTth2.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-fMBOyTci.js";import{CheckboxStory as c}from"./Checkbox.stories-B3f4lUoY.js";import d from"./Help.stories-K1edltlJ.js";import k from"./RadioButton.stories-B2Rq4fGC.js";import{RadioPanel as u}from"./RadioPanel.stories-CwjPJGYH.js";import{F as g}from"./FieldGroup-D7eDtvTP.js";import{C as h}from"./Checkbox-BhTHbwyD.js";import{R as b}from"./RadioPanel-19iCI0UM.js";import{H as x}from"./Help-CsZUFM0v.js";import{R as C}from"./RadioButton-BQuL0nn9.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-9xL4xGZy.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-CG4K7n5g.js";import"./SlotComponent-63MtEt2W.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CKAywVkz.js";import"./usePreviousValue-IiOdSTVh.js";import"./Loader-C-A8cQm4.js";import"./useDelayedRender-BJQbbtLa.js";import"./BaseRadioButton.stories-UDbpvJh_.js";import"./BaseRadioButton-B2i2OinW.js";import"./useId-DSDmO2rg.js";import"./Title-CvYJfoLj.js";import"./Card-CuXTT6SD.js";import"./Text-BuUmFl2x.js";import"./Tag-DtpgRGn3.js";import"./ExpandablePanel-BNCBlsAt.js";import"./useAnimatedHeightBetween-Ds8rV-of.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-CyHZ_-GV.js";import"./Expander-CQUhgXIb.js";import"./ChevronDownIcon-D5eKrihs.js";import"./Icon-CddasP8G.js";import"./ChevronUpIcon-DVz1VsRi.js";import"./ListItem-H46j0oGw.js";import"./Label-CXlnLerW.js";import"./SupportLabel-BvRXTvyp.js";import"./SuccessIcon-BbXfnb9w.js";import"./WarningIcon-330l-PRO.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
