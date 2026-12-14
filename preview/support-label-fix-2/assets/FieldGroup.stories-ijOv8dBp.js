import{r as p,j as s}from"./iframe-ByFI8fo1.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-D5YRuj-I.js";import{CheckboxStory as c}from"./Checkbox.stories-C4lo9nuv.js";import k from"./Help.stories-DnBO7b2L.js";import u from"./RadioButton.stories-ErIwtG8e.js";import{RadioPanel as g}from"./RadioPanel.stories-bQpsCSx_.js";import{F as h}from"./FieldGroup-8LAV0jIV.js";import{C as b}from"./Checkbox-DArTMZG0.js";import{R as x}from"./RadioPanel-PeVZgr6q.js";import{H as C}from"./Help-C2qR-1FL.js";import{R as G}from"./RadioButton-BZJ8bgWg.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DuQsyRPE.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-DHh8YTqP.js";import"./SlotComponent-CaSBgt3x.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Blei0Z4B.js";import"./usePreviousValue-D7Z5mhfG.js";import"./Loader-B9VcXCJn.js";import"./useDelayedRender-BYLyeodg.js";import"./useId-vHjw5YMG.js";import"./Label-XIKRta6M.js";import"./SupportLabel-Csstr6La.js";import"./SuccessIcon-CHY88EFr.js";import"./Icon-iPO5oYQK.js";import"./WarningIcon-8CujhMLU.js";import"./Text-BGzOeNbQ.js";import"./BaseRadioButton.stories-CnrYyv8s.js";import"./BaseRadioButton-D5VYJMai.js";import"./Title-ByNMH0Bm.js";import"./Card-DexuK40w.js";import"./Tag-B0o3K4wE.js";import"./ExpandablePanel-DCGDqHM4.js";import"./useAnimatedHeightBetween-CHY4hHvi.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DwnsWEEW.js";import"./Expander-IQXqBueh.js";import"./ChevronDownIcon-Dt4TrnQT.js";import"./ChevronUpIcon-DSqx-mCd.js";import"./ListItem-D5kREWIs.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
