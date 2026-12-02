import{r as p,j as i}from"./iframe-ChZ4Yer7.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-ChpfB0_h.js";import{CheckboxStory as c}from"./Checkbox.stories-C_u4bhB_.js";import d from"./Help.stories-C86uEsb8.js";import k from"./RadioButton.stories-CjqjX4i5.js";import{RadioPanel as u}from"./RadioPanel.stories-DfDsuaCd.js";import{F as g}from"./FieldGroup-6FQew4JJ.js";import{C as h}from"./Checkbox-Bis2vjfw.js";import{R as b}from"./RadioPanel-DjPIMVKu.js";import{H as x}from"./Help-DaYiRI_z.js";import{R as C}from"./RadioButton-rXOJQSFC.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-D_8X8uSr.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-B6RYdMRa.js";import"./SlotComponent-j3PN0rv0.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BbQuxzzT.js";import"./usePreviousValue-DY_nBFqj.js";import"./Loader-DfkbUC15.js";import"./useDelayedRender-D44zvHqe.js";import"./BaseRadioButton.stories-Dsx_h609.js";import"./BaseRadioButton-BeErDxuu.js";import"./useId-x57eGipn.js";import"./Title-CrqS5EYL.js";import"./Card-sHC2P2Wd.js";import"./Text-BSA4I8ga.js";import"./Tag-BzQPerkY.js";import"./ExpandablePanel-iiVkd5cK.js";import"./useAnimatedHeightBetween-B56J8d_f.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-B_UsLZ6q.js";import"./Expander-DjL29h7G.js";import"./ChevronDownIcon-Dr8n3qKu.js";import"./Icon-CtDIFGeg.js";import"./ChevronUpIcon-Cz5ClKBI.js";import"./ListItem-DkYfGnfn.js";import"./Label-DD3UioYk.js";import"./SupportLabel-DNZmyuH1.js";import"./SuccessIcon-Dzh6zLXR.js";import"./WarningIcon-DaTwx9qP.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
