import{r as p,j as i}from"./iframe--x5zI9yC.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-DLRnoIP_.js";import{CheckboxStory as c}from"./Checkbox.stories-Cwivod3_.js";import d from"./Help.stories-BoNuP-sE.js";import k from"./RadioButton.stories-CTWY0jos.js";import{RadioPanel as u}from"./RadioPanel.stories-C7PrNYbp.js";import{F as g}from"./FieldGroup-CXIUsXyu.js";import{C as h}from"./Checkbox-B0_5YCal.js";import{R as b}from"./RadioPanel-04LPPOyN.js";import{H as x}from"./Help-DeHz_EwK.js";import{R as C}from"./RadioButton-CE-tfva2.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DBJXoB2Z.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-YnGGFPes.js";import"./SlotComponent-BXByDaAY.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CDBi-tCW.js";import"./usePreviousValue-mBaepekG.js";import"./Loader-C48P2cXH.js";import"./useDelayedRender-CcacFOwW.js";import"./useId-Lc-UAPa2.js";import"./Label-WiJwNF0p.js";import"./SupportLabel-DvAcKsUP.js";import"./SuccessIcon-DxITSShZ.js";import"./Icon-C4gVwTnA.js";import"./WarningIcon-C71e_Eok.js";import"./Text-RnzGZO2Q.js";import"./BaseRadioButton.stories-DgruHBjF.js";import"./BaseRadioButton-BW271jzl.js";import"./Title-DZzwGRj2.js";import"./Card-fKgNud_q.js";import"./Tag-CzTrw1jT.js";import"./ExpandablePanel-CLi0mCXn.js";import"./useAnimatedHeightBetween-CO2fE7kC.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-npUt-4UM.js";import"./Expander-BELLncqG.js";import"./ChevronDownIcon-ud6gVMPP.js";import"./ChevronUpIcon-C3l6GTn2.js";import"./ListItem-DH_1RAaq.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
