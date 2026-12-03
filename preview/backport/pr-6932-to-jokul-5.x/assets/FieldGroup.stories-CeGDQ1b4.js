import{r as p,j as i}from"./iframe-DeM0fcbN.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-D9Y7re6U.js";import{CheckboxStory as c}from"./Checkbox.stories-DelvbPj-.js";import d from"./Help.stories-CgwySmmm.js";import k from"./RadioButton.stories-DoJuTjwP.js";import{RadioPanel as u}from"./RadioPanel.stories-CCErdc-a.js";import{F as g}from"./FieldGroup-BIs41nTv.js";import{C as h}from"./Checkbox-D3TSReGf.js";import{R as b}from"./RadioPanel-BN7X6zph.js";import{H as x}from"./Help-CgjhuTh9.js";import{R as C}from"./RadioButton-C9IE6hBz.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-nnICrYwI.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-BiFPqCT6.js";import"./SlotComponent-Cx7EbKVc.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Dd_qK-U2.js";import"./usePreviousValue-Bfc6j4d9.js";import"./Loader-B8DsXGYt.js";import"./useDelayedRender-4qiqGRUX.js";import"./useId-DqYmbf4D.js";import"./Label-BmzX9ov-.js";import"./SupportLabel-ac4bAHZ2.js";import"./SuccessIcon-CDO-8qbZ.js";import"./Icon-CKD5f5VX.js";import"./WarningIcon-IBW7HTDV.js";import"./Text-lXtvrFNR.js";import"./BaseRadioButton.stories-BoFEx_jg.js";import"./BaseRadioButton-C9lJjDf2.js";import"./Title-B2wDw8SA.js";import"./Card-CVAfVD0W.js";import"./Tag-OreV8jg2.js";import"./ExpandablePanel-BAiLQTKr.js";import"./useAnimatedHeightBetween-BKtD-xXR.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-1sIOq4Ym.js";import"./Expander-B8yWETl7.js";import"./ChevronDownIcon-2qtmunQJ.js";import"./ChevronUpIcon-DKjZxI5D.js";import"./ListItem-DI-yYGXc.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
