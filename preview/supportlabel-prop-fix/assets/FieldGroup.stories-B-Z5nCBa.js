import{r as p,j as s}from"./iframe-Cm2wRji_.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-BRToCl1Y.js";import{CheckboxStory as c}from"./Checkbox.stories-f0wlG6VF.js";import k from"./Help.stories-Cjg-6k7J.js";import u from"./RadioButton.stories-Cg9qiH6m.js";import{RadioPanel as g}from"./RadioPanel.stories-CDYkdU1x.js";import{F as h}from"./FieldGroup-BBbch5Rr.js";import{C as b}from"./Checkbox-CpOnJqip.js";import{R as x}from"./RadioPanel-CkMuTksz.js";import{H as C}from"./Help-BiUsXrs-.js";import{R as G}from"./RadioButton-BUhLSHWG.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-2vjuKFYx.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-B0EuqHo2.js";import"./SlotComponent-D536OzRI.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DN0UfphB.js";import"./usePreviousValue-DARRcOEf.js";import"./Loader-B2m5XjVQ.js";import"./useDelayedRender-HPDW4k0v.js";import"./useId-G157p2Hu.js";import"./Label-DpRPcitw.js";import"./SupportLabel-Bw2JqMQr.js";import"./SuccessIcon-BeafVSJN.js";import"./Icon-57t8qVI3.js";import"./WarningIcon-BqHOw8ud.js";import"./Text-CPqob_cE.js";import"./BaseRadioButton.stories-0f5SIVAb.js";import"./BaseRadioButton-DkZiwRvN.js";import"./Title-Dn1wv6w6.js";import"./Card-bW0RwCaE.js";import"./Tag-fuxNirKb.js";import"./ExpandablePanel-CaK2Qkpn.js";import"./useAnimatedHeightBetween-BVWKbQv4.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-BShpUh4H.js";import"./Expander-DW5vi15n.js";import"./ChevronDownIcon-DPMzsvuv.js";import"./ChevronUpIcon-Cm2HGQG-.js";import"./ListItem-CyUHef_O.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "Legend som sideoverskrift",
  args: {
    legend: "Hvordan vil du bli kontaktet?",
    labelProps: {
      pageHeading: true
    }
  }
}`,...n.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Field Group med tooltip",
  args: {
    tooltip: <Help {...HelpStories.args} />
  }
}`,...m.parameters?.docs?.source}}};export{r as FieldGroupCheckboxGroup,a as FieldGroupCheckboxPanelGroup,t as FieldGroupRadioPanelGroup,m as GroupWithTooltip,n as LegendSomSideoverskrift,o as RadioGroup,de as __namedExportsOrder,le as default};
