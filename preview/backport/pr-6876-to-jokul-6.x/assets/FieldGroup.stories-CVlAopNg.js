import{r as p,j as i}from"./iframe-CX3Kt9SH.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-YFHTRtcK.js";import{CheckboxStory as c}from"./Checkbox.stories-DnGB-Yhg.js";import d from"./Help.stories-BwXN5RCf.js";import k from"./RadioButton.stories-B8LUqanV.js";import{RadioPanel as u}from"./RadioPanel.stories-0j-VeGi6.js";import{F as g}from"./FieldGroup-B-QvFPAm.js";import{C as h}from"./Checkbox-CCQAmBK_.js";import{R as b}from"./RadioPanel-Jhl42Ppf.js";import{H as x}from"./Help-Bj0kY-TZ.js";import{R as C}from"./RadioButton-DKSDwQ63.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DF4Ot8tt.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-3sw0-Pem.js";import"./SlotComponent-Bteru37-.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DcC6xWOf.js";import"./usePreviousValue-BLx75KQx.js";import"./Loader-DNSq9LXG.js";import"./useDelayedRender-CF2JekFV.js";import"./useId-CC9Ow_NV.js";import"./Label-D4jdk6wT.js";import"./SupportLabel-DaJS3HZP.js";import"./SuccessIcon-DoN1U_jx.js";import"./Icon-N8TCDi7V.js";import"./WarningIcon-Cz6xuR1s.js";import"./Text-DN8uh_Du.js";import"./BaseRadioButton.stories-Cf5tzEFY.js";import"./BaseRadioButton-BQYP-Xdp.js";import"./Title-um_fRUOh.js";import"./Card-D9K7EWm1.js";import"./Tag-B8Vx4fco.js";import"./ExpandablePanel-BvJl96gT.js";import"./useAnimatedHeightBetween-ZYFI0jhK.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-D7PuW6Zp.js";import"./Expander-D8ji3-n7.js";import"./ChevronDownIcon-2RVVxlKM.js";import"./ChevronUpIcon-C18MNi1y.js";import"./ListItem-M9fU6I7H.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
