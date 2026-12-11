import{r as p,j as i}from"./iframe-Du6hhWS_.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CNXCTboJ.js";import{CheckboxStory as c}from"./Checkbox.stories-Dc_Hky4i.js";import d from"./Help.stories-Bg1xBj-E.js";import k from"./RadioButton.stories-Cu0NhmLc.js";import{RadioPanel as u}from"./RadioPanel.stories-BbIDJFiJ.js";import{F as g}from"./FieldGroup-Dk-0uMkk.js";import{C as h}from"./Checkbox-r2NWjXac.js";import{R as b}from"./RadioPanel--aYFxccw.js";import{H as x}from"./Help-B7Kle0rZ.js";import{R as C}from"./RadioButton-CptpTR0z.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-FepR7AJd.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-BjBBQc7N.js";import"./SlotComponent-CRz813St.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DjwcOCj-.js";import"./usePreviousValue-151Rvs45.js";import"./Loader-DhGBLEmu.js";import"./useDelayedRender-BbSFMPic.js";import"./useId-CTJm7i85.js";import"./Label-CTUh4qMv.js";import"./SupportLabel-CKk91ohw.js";import"./SuccessIcon-Bdqg2QW3.js";import"./Icon-BPSJIJDV.js";import"./WarningIcon-0w0JsZ2r.js";import"./Text-CFTNTaCO.js";import"./BaseRadioButton.stories-D9F0AOKT.js";import"./BaseRadioButton-zcCS4a16.js";import"./Title-CEQjIRnZ.js";import"./Card-FN_04sK1.js";import"./Tag-QJvfgf3V.js";import"./ExpandablePanel-BjmY7t8r.js";import"./useAnimatedHeightBetween-Drihuji6.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-JxK883TS.js";import"./Expander-DCRN9SGw.js";import"./ChevronDownIcon-CjfbeXOh.js";import"./ChevronUpIcon-5Z-pi9YJ.js";import"./ListItem-CYHjEtY-.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
