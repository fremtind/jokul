import{r as p,j as i}from"./iframe-DKZXiouq.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-DSmFdYIU.js";import{CheckboxStory as c}from"./Checkbox.stories-BHtXOIGW.js";import d from"./Help.stories-Dfq_pkxU.js";import k from"./RadioButton.stories-BEad4iTo.js";import{RadioPanel as u}from"./RadioPanel.stories-CWox8Yak.js";import{F as g}from"./FieldGroup-JYQfwrrV.js";import{C as h}from"./Checkbox-BTGVe8XL.js";import{R as b}from"./RadioPanel-Isa5pONd.js";import{H as x}from"./Help-DfdD-yEo.js";import{R as C}from"./RadioButton-DTAacnfu.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DR97cye7.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-D_Lv6Lz0.js";import"./SlotComponent-BYP49HcO.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DJok5c16.js";import"./usePreviousValue-CggL6ide.js";import"./Loader-BfO9JWuA.js";import"./useDelayedRender-co5r8HkF.js";import"./useId-CGOaK0wp.js";import"./Label-CMNeHQbr.js";import"./SupportLabel-DjZ_2oSi.js";import"./SuccessIcon-BQOWpbhK.js";import"./Icon-C9JDRwRB.js";import"./WarningIcon-CmpoyMit.js";import"./Text-g35udbOr.js";import"./BaseRadioButton.stories-DbATZHg0.js";import"./BaseRadioButton-Bi_47xdF.js";import"./Title-DRhIdAZp.js";import"./Card-D8ZnHGBn.js";import"./Tag-uVdEU1o2.js";import"./ExpandablePanel-BSxwUs0T.js";import"./useAnimatedHeightBetween-CE4ERQMS.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-BFWzRMVc.js";import"./Expander-Qd_mxegH.js";import"./ChevronDownIcon-DtCvT3H8.js";import"./ChevronUpIcon-DF23LsKA.js";import"./ListItem-DCvb53Ww.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
