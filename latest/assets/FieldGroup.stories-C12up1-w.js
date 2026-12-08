import{r as p,j as i}from"./iframe-D3t7uJw6.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-tGGo6lw0.js";import{CheckboxStory as c}from"./Checkbox.stories-BENQmrMl.js";import d from"./Help.stories-B8IJ9z9K.js";import k from"./RadioButton.stories-DWq63XTr.js";import{RadioPanel as u}from"./RadioPanel.stories-BppEc_dz.js";import{F as g}from"./FieldGroup-J7vDR7on.js";import{C as h}from"./Checkbox-B46uMmxm.js";import{R as b}from"./RadioPanel-Fh9SDWwE.js";import{H as x}from"./Help-BolB1lmx.js";import{R as C}from"./RadioButton-BRKTLQue.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CVImCGpg.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-Di8YeKDZ.js";import"./SlotComponent-DyBadBUW.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-nWw3mGok.js";import"./usePreviousValue-DZyVb3NH.js";import"./Loader-DjquNie5.js";import"./useDelayedRender-kK4PyFBj.js";import"./useId-7jCrtZUX.js";import"./Label-Bduq216V.js";import"./SupportLabel-DY8YSUj5.js";import"./SuccessIcon-BC8-S1Wm.js";import"./Icon-DAyfUYlw.js";import"./WarningIcon-C2zK_Y64.js";import"./Text-CjYfZDaU.js";import"./BaseRadioButton.stories-B6dhlIK9.js";import"./BaseRadioButton-DsFICLqk.js";import"./Title-CvnsCpgM.js";import"./Card-C52GSULm.js";import"./Tag-CcEe3aSB.js";import"./ExpandablePanel-CNFwibiK.js";import"./useAnimatedHeightBetween-BGY-PMoF.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CSgFWttv.js";import"./Expander-JpMsQv8a.js";import"./ChevronDownIcon-D6SYuzqM.js";import"./ChevronUpIcon-BTP47JzO.js";import"./ListItem-qPfo-VH5.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
