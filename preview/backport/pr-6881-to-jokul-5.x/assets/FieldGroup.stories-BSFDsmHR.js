import{r as p,j as i}from"./iframe-BL5TVE5p.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-BO99uvuE.js";import{CheckboxStory as c}from"./Checkbox.stories-tA4e0Zgt.js";import d from"./Help.stories-BEtJt2Jo.js";import k from"./RadioButton.stories-D_OqRTrk.js";import{RadioPanel as u}from"./RadioPanel.stories-BDI-IYW0.js";import{F as g}from"./FieldGroup-CFRaaIu2.js";import{C as h}from"./Checkbox-Bm3psFQG.js";import{R as b}from"./RadioPanel-GTzs2yxE.js";import{H as x}from"./Help-Buh_W6od.js";import{R as C}from"./RadioButton-Cs2eX25t.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-Cx76pGz2.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-Dyzy4fOY.js";import"./SlotComponent-DKUTlBWt.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BVQMAwwu.js";import"./usePreviousValue-CcLIKP68.js";import"./Loader-CdlAMYiQ.js";import"./useDelayedRender-iB4Jg1pv.js";import"./BaseRadioButton.stories-DHRY9IbF.js";import"./BaseRadioButton-KZ5f3dU7.js";import"./useId-BAZVZqgY.js";import"./Title-YsRDYuN8.js";import"./Card-B9dYW_dn.js";import"./Text-CU2Hvb8m.js";import"./Tag-C-vfkRAp.js";import"./ExpandablePanel-BYau8-FK.js";import"./useAnimatedHeightBetween-BH5TEfFy.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-DFG9QPkS.js";import"./Expander-DDVoQ5XA.js";import"./ChevronDownIcon-CMVQaj2Z.js";import"./Icon-BbJ72jmX.js";import"./ChevronUpIcon-D9EnRUsD.js";import"./ListItem-u_yk58__.js";import"./Label-BivVhrVg.js";import"./SupportLabel-hxdaTDct.js";import"./SuccessIcon-BVTD4tgH.js";import"./WarningIcon-B8G_AUpG.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
