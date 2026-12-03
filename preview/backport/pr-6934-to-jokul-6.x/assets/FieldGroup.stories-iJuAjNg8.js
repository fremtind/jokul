import{r as p,j as i}from"./iframe-MBPk2Ong.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-D_i0Ptuw.js";import{CheckboxStory as c}from"./Checkbox.stories-ggJtZycU.js";import d from"./Help.stories-DkCLT1Re.js";import k from"./RadioButton.stories-ClvYO58C.js";import{RadioPanel as u}from"./RadioPanel.stories-HByAk-6k.js";import{F as g}from"./FieldGroup-C97payVn.js";import{C as h}from"./Checkbox-CEcLYqdm.js";import{R as b}from"./RadioPanel-CmgNPVMU.js";import{H as x}from"./Help-CJ8zF7ok.js";import{R as C}from"./RadioButton-C99jb9xt.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-Vhh8Sq1z.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-BWUIrP7E.js";import"./SlotComponent-JQ5aGfAM.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-3yPy69P7.js";import"./usePreviousValue-BIcpjZ6G.js";import"./Loader-BwmyNeZH.js";import"./useDelayedRender-CtBM4ZCx.js";import"./useId-DSQNG7XS.js";import"./Label-DaURVfU-.js";import"./SupportLabel-CEfx1WoZ.js";import"./SuccessIcon-D9aWft8h.js";import"./Icon-C97S0kSx.js";import"./WarningIcon-BvWrDjKK.js";import"./Text-CAX-PPkw.js";import"./BaseRadioButton.stories-BnkoPfK5.js";import"./BaseRadioButton-DrIjW-Uz.js";import"./Title-CovOcTiU.js";import"./Card-BX1RRTwl.js";import"./Tag-BljNUKrm.js";import"./ExpandablePanel-CKShJE7a.js";import"./useAnimatedHeightBetween-BFghwDWA.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-C-iC0nhL.js";import"./Expander-CdfIN-db.js";import"./ChevronDownIcon-BQI0-won.js";import"./ChevronUpIcon-BjJ60VHY.js";import"./ListItem-1YAZoDkF.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
