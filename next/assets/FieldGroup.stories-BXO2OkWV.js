import{r as p,j as s}from"./iframe-Y1zrUtWD.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-BaHzrLAu.js";import{CheckboxStory as c}from"./Checkbox.stories-DeT8VYeN.js";import k from"./Help.stories-DLsKSzyN.js";import u from"./RadioButton.stories-BRYm3Gp2.js";import{RadioPanel as g}from"./RadioPanel.stories-z-d3D7Vc.js";import{F as h}from"./FieldGroup-CypHXyzF.js";import{C as b}from"./Checkbox-DFVOPhq1.js";import{R as x}from"./RadioPanel-DbjeBQMC.js";import{H as C}from"./Help-C4K3xkxA.js";import{R as G}from"./RadioButton-D3fPYB5Z.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-mg56EKG5.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-D3tu0Ouk.js";import"./SlotComponent-DqJoaJhE.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-C-i49NYz.js";import"./usePreviousValue-D_svtpzd.js";import"./Loader-C8wMwnSq.js";import"./useDelayedRender-BpqRWttI.js";import"./useId-BCLSxw3_.js";import"./Label-D5QLJ0cU.js";import"./SupportLabel-YYvT69L7.js";import"./SuccessIcon-BWTPFGpd.js";import"./Icon-DE8FmvUe.js";import"./WarningIcon-DuOvlhTh.js";import"./Text-CjPol7z9.js";import"./BaseRadioButton.stories-BrAHJIk6.js";import"./BaseRadioButton-VLuU19Ak.js";import"./Title-BAfdYf-z.js";import"./Card-Cc28-mWz.js";import"./Tag-B0voJvEo.js";import"./ExpandablePanel-K06VAb8t.js";import"./useAnimatedHeightBetween-_fkxrh1e.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DSFyrbo6.js";import"./Expander-D6_1LxQr.js";import"./ChevronDownIcon-BKM6r2rt.js";import"./ChevronUpIcon-_-8P6xsp.js";import"./ListItem-B0TpiLyO.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
