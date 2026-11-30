import{r as p,j as s}from"./iframe-D9UbDG0W.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-B_qI3YvI.js";import{CheckboxStory as c}from"./Checkbox.stories-YWeQuQ7I.js";import k from"./Help.stories-Cg53jV1m.js";import u from"./RadioButton.stories-CTehT2CY.js";import{RadioPanel as g}from"./RadioPanel.stories-CTQj8QLu.js";import{F as h}from"./FieldGroup-B4Mo1ONP.js";import{C as b}from"./Checkbox-srMBg9zB.js";import{R as x}from"./RadioPanel-C60iXQeQ.js";import{H as C}from"./Help-DTkzIkjk.js";import{R as G}from"./RadioButton-CYDOF9nR.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-Cp46hGmq.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-BbUuPRyy.js";import"./SlotComponent-BeLOytui.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CPdXQeKU.js";import"./usePreviousValue-DbQTspBF.js";import"./Loader-9sEaBcmE.js";import"./useDelayedRender-D8IRBXS6.js";import"./useId-DjvmtwRx.js";import"./Label-Cv67ZOI_.js";import"./SupportLabel-DwxjPDRv.js";import"./SuccessIcon-pi_xD2S1.js";import"./Icon-C3ccrpfg.js";import"./WarningIcon-B8TqwEx4.js";import"./Text-Dyogjc77.js";import"./BaseRadioButton.stories-B3XqY9Nq.js";import"./BaseRadioButton-N07qOt_k.js";import"./Title-IpXGxxsM.js";import"./Card-7uzD_Sxl.js";import"./Tag-DLpfJhyw.js";import"./ExpandablePanel-CCR_7cGh.js";import"./useAnimatedHeightBetween-V6xiSICf.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-B31I7tp1.js";import"./Expander-BahPm7Mh.js";import"./ChevronDownIcon-BN1QcqK6.js";import"./ChevronUpIcon-CnO6XMWF.js";import"./ListItem-DW39-6fO.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
