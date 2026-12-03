import{r as p,j as s}from"./iframe-BbdEYHjx.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-BdoWXZh7.js";import{CheckboxStory as c}from"./Checkbox.stories-Ce28Hgb0.js";import k from"./Help.stories-DpVBnHFM.js";import u from"./RadioButton.stories-BmEz1RbZ.js";import{RadioPanel as g}from"./RadioPanel.stories-BgUCWSxH.js";import{F as h}from"./FieldGroup-B-cCLDkk.js";import{C as b}from"./Checkbox-BaOY-9xL.js";import{R as x}from"./RadioPanel-DASdwmjE.js";import{H as C}from"./Help-D1QNJyR7.js";import{R as G}from"./RadioButton-D7aHmswP.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DROvj_v6.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-kxkWeFvb.js";import"./SlotComponent-e42qcQ-q.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DcAHcXOk.js";import"./usePreviousValue-BMfBKLVk.js";import"./Loader-CMC5u7gk.js";import"./useDelayedRender-DpgxW2GA.js";import"./useId-BH_LjY9t.js";import"./Label-BxNE6hch.js";import"./SupportLabel-BqXSTj4h.js";import"./SuccessIcon-CDDi0DV9.js";import"./Icon-BloGPhmu.js";import"./WarningIcon-CbN6K4l4.js";import"./Text-CC69BUsP.js";import"./BaseRadioButton.stories-BYE93XtA.js";import"./BaseRadioButton-CphrmdpG.js";import"./Title-DV3GgjZg.js";import"./Card-Bm78poLj.js";import"./Tag-BRE7xaKj.js";import"./ExpandablePanel-BBcZKEnO.js";import"./useAnimatedHeightBetween-Byfl5DG_.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-BHKzqto8.js";import"./Expander-B8yJmN5D.js";import"./ChevronDownIcon-CuUA1KPe.js";import"./ChevronUpIcon-2jGihU06.js";import"./ListItem-DtpiklM2.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
