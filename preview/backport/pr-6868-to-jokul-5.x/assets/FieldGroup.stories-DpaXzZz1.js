import{r as p,j as i}from"./iframe-bQWaiKER.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-C3EhNKJs.js";import{CheckboxStory as c}from"./Checkbox.stories-BEwLWjGi.js";import d from"./Help.stories-BVBcaUIH.js";import k from"./RadioButton.stories-y0bqRK8b.js";import{RadioPanel as u}from"./RadioPanel.stories-BNgz-FKl.js";import{F as g}from"./FieldGroup-tbd5aGo8.js";import{C as h}from"./Checkbox-cedHd-3k.js";import{R as b}from"./RadioPanel-DrqLM__p.js";import{H as x}from"./Help-B19cVDvV.js";import{R as C}from"./RadioButton-DWlfrplQ.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BIRS6-F3.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-DDoE_I1g.js";import"./SlotComponent-CW5tKkjH.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CSdTpxLK.js";import"./usePreviousValue-DsJhEJYO.js";import"./Loader-BAS8ilf9.js";import"./useDelayedRender-CyfCu5yY.js";import"./BaseRadioButton.stories-8VZWQSy4.js";import"./BaseRadioButton-B7D3aauf.js";import"./useId-Dyy7UEG0.js";import"./Title-C9xGpSKE.js";import"./Card-Bz_wdhco.js";import"./Text-Dp7i8zT7.js";import"./Tag-BJKJBepp.js";import"./ExpandablePanel-B4mMxIA3.js";import"./useAnimatedHeightBetween-B_yZxdRL.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-DCBB8N0h.js";import"./Expander-SWQRh8th.js";import"./ChevronDownIcon-CpeGRk9s.js";import"./Icon-CA6wiK45.js";import"./ChevronUpIcon-BUpQu9BU.js";import"./ListItem-AzHEhGqG.js";import"./Label-D1lAg_WA.js";import"./SupportLabel-CLZaXyis.js";import"./SuccessIcon-D_fiCINX.js";import"./WarningIcon-60RpzjPX.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
