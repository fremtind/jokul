import{r as p,j as i}from"./iframe-DEWJOai1.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-C7A2jjP6.js";import{CheckboxStory as c}from"./Checkbox.stories-Bg2JqWFt.js";import d from"./Help.stories-CI2Frz-d.js";import k from"./RadioButton.stories-99l6_gWQ.js";import{RadioPanel as u}from"./RadioPanel.stories-Bi1mhSwC.js";import{F as g}from"./FieldGroup-BS2JPhHL.js";import{C as h}from"./Checkbox-CDWSNpPm.js";import{R as b}from"./RadioPanel-80XNeojO.js";import{H as x}from"./Help-DRvTLztp.js";import{R as C}from"./RadioButton-Df9Q9CII.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-Btmm-kw9.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-BlaZt1k9.js";import"./SlotComponent-BDX_2V1N.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BAepLZ6q.js";import"./usePreviousValue-nvhkOiIt.js";import"./Loader-Bxu7JUjX.js";import"./useDelayedRender-DGW3JIXc.js";import"./useId-CJ4hzs95.js";import"./Label-COxFoWIA.js";import"./SupportLabel-BcsN9zhe.js";import"./SuccessIcon-nenWRM_e.js";import"./Icon-CjeAiPUd.js";import"./WarningIcon-tmppEUmy.js";import"./Text-u1srlbKh.js";import"./BaseRadioButton.stories-C839N5vV.js";import"./BaseRadioButton-fmdweoZB.js";import"./Title-JqnJnYAl.js";import"./Card-DisT_mWG.js";import"./Tag-Ca2ZLKva.js";import"./ExpandablePanel-Dfm_m6ya.js";import"./useAnimatedHeightBetween-DyhFbhhn.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-DO-MJmWK.js";import"./Expander-e3X5qUFl.js";import"./ChevronDownIcon-BM8U-F4V.js";import"./ChevronUpIcon-Cc1l9UfA.js";import"./ListItem-BaSeM-Yv.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
