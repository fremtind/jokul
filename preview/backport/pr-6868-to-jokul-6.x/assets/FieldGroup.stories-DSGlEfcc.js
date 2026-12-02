import{r as p,j as i}from"./iframe-RFrwGrt3.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CfN7C1DN.js";import{CheckboxStory as c}from"./Checkbox.stories-Dk0BpRpM.js";import d from"./Help.stories-COv0GQF6.js";import k from"./RadioButton.stories-D-oJstCc.js";import{RadioPanel as u}from"./RadioPanel.stories-BZpvli_Z.js";import{F as g}from"./FieldGroup-Dw_0B_pU.js";import{C as h}from"./Checkbox-DEgL-Z1H.js";import{R as b}from"./RadioPanel-6fbzBrfM.js";import{H as x}from"./Help-DVj_ztT_.js";import{R as C}from"./RadioButton-BxArJcnq.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DlG_Ku_f.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-DVOlZ8V1.js";import"./SlotComponent-CDBfa2IH.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DQcMLvtc.js";import"./usePreviousValue-DsGuPnkN.js";import"./Loader-x82A3oYv.js";import"./useDelayedRender-mWJM747d.js";import"./useId-D_YaC8q1.js";import"./Label-OVVfPlk7.js";import"./SupportLabel-CuZgXWA-.js";import"./SuccessIcon-CDnZRWbM.js";import"./Icon-DWpZ9uMw.js";import"./WarningIcon-9AgGX8fh.js";import"./Text-DceM7iy_.js";import"./BaseRadioButton.stories-Dal10tAA.js";import"./BaseRadioButton-C7PYaCei.js";import"./Title-IjDoqzbX.js";import"./Card-D0_as7WK.js";import"./Tag-Br71r3L5.js";import"./ExpandablePanel-hHx4ikXv.js";import"./useAnimatedHeightBetween-B2yNAQHH.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-BysBgzTt.js";import"./Expander-DDqLxuXf.js";import"./ChevronDownIcon-D4DSSBeN.js";import"./ChevronUpIcon-m7jU6c2B.js";import"./ListItem-CoT9gdVy.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
