import{r as p,j as i}from"./iframe-CJ87JuGW.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-DSQKnMw6.js";import{CheckboxStory as c}from"./Checkbox.stories-H5lL6yKi.js";import d from"./Help.stories-BexfxLYd.js";import k from"./RadioButton.stories-DkbzF70n.js";import{RadioPanel as u}from"./RadioPanel.stories-BxbvGLZS.js";import{F as g}from"./FieldGroup-C4lTKwn4.js";import{C as h}from"./Checkbox-DOAyGdGa.js";import{R as b}from"./RadioPanel-Bzn1veyP.js";import{H as x}from"./Help-WcgVk-5k.js";import{R as C}from"./RadioButton-Bf7gaq_-.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-P0ah9pmI.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-DSwGrfJx.js";import"./SlotComponent-BmYB6NhJ.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CcYCuxbN.js";import"./usePreviousValue-CFFwCbwJ.js";import"./Loader-CPss8mIC.js";import"./useDelayedRender-DX_eZr9v.js";import"./BaseRadioButton.stories-C0_7gdCV.js";import"./BaseRadioButton-BIKbf4Id.js";import"./useId-BBBWZZ3h.js";import"./Title-BlVyvrxG.js";import"./Card-DoNrdqw5.js";import"./Text-Df2FtcRI.js";import"./Tag-BEtplT7d.js";import"./ExpandablePanel-EGg19xxd.js";import"./useAnimatedHeightBetween-CA3Zhopx.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-DDP-Wm8a.js";import"./Expander-2qfRP20l.js";import"./ChevronDownIcon-DIyQx8qB.js";import"./Icon-DcPLgos9.js";import"./ChevronUpIcon-bEBFbs8s.js";import"./ListItem-BjV8Kg1f.js";import"./Label-54AiOF_H.js";import"./SupportLabel-BIgn6LKB.js";import"./SuccessIcon-DWpjFcpo.js";import"./WarningIcon-Bv-EtZ9n.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
