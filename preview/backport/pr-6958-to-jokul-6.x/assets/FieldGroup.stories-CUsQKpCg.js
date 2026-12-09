import{r as p,j as i}from"./iframe-D_3uffzG.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-BhS_okdw.js";import{CheckboxStory as c}from"./Checkbox.stories-gBxWSHPf.js";import d from"./Help.stories-Cn9c4gsd.js";import k from"./RadioButton.stories-DeJWzbiU.js";import{RadioPanel as u}from"./RadioPanel.stories-kiewlM2z.js";import{F as g}from"./FieldGroup-LMIKDkoU.js";import{C as h}from"./Checkbox-BXXipMLX.js";import{R as b}from"./RadioPanel-jZjSK3qn.js";import{H as x}from"./Help-BPZs7i-k.js";import{R as C}from"./RadioButton-D_AWBVn7.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-g83iiHn8.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-Ro9yUaQJ.js";import"./SlotComponent-CfHgbrLx.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-D2uV-d_m.js";import"./usePreviousValue-C1qzPu2e.js";import"./Loader-DjU6YDEv.js";import"./useDelayedRender-khhIdFgy.js";import"./useId-CN4PFppq.js";import"./Label-DshyvZ7i.js";import"./SupportLabel-_cRbw-j5.js";import"./SuccessIcon-CXVNmtpS.js";import"./Icon-rEZU3IBn.js";import"./WarningIcon-B7Wogmk-.js";import"./Text-C9KBky1u.js";import"./BaseRadioButton.stories-DKv8ieO4.js";import"./BaseRadioButton-BkJEAN9t.js";import"./Title-AZtFzb5B.js";import"./Card-DCCytN9G.js";import"./Tag-DKmoun7e.js";import"./ExpandablePanel-DK00zNH5.js";import"./useAnimatedHeightBetween-DVjp3SV8.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CoLrDYPE.js";import"./Expander-XIPPgPlB.js";import"./ChevronDownIcon-g8-AZTOl.js";import"./ChevronUpIcon-B3_GOdQH.js";import"./ListItem-fQSmXxSQ.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
