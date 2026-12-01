import{r as p,j as i}from"./iframe-BX1YmguI.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-BrHsJJ7Z.js";import{CheckboxStory as c}from"./Checkbox.stories-De41AZtX.js";import d from"./Help.stories-CNtlC6Ga.js";import k from"./RadioButton.stories-BXcPU-Lb.js";import{RadioPanel as u}from"./RadioPanel.stories-Ct3N_A1h.js";import{F as g}from"./FieldGroup-ztxRIrxy.js";import{C as h}from"./Checkbox-Du8ZdGgg.js";import{R as b}from"./RadioPanel-CIofA1ob.js";import{H as x}from"./Help-ZGrE-e_4.js";import{R as C}from"./RadioButton-DkcElXQX.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DMAFofkg.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-B51irzRI.js";import"./SlotComponent-D_sJpe41.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Cn-JjYlE.js";import"./usePreviousValue-DNV3guF9.js";import"./Loader-KXKz2iYW.js";import"./useDelayedRender-DWl78ogU.js";import"./BaseRadioButton.stories-B8bS2V_U.js";import"./BaseRadioButton-Dch2n9Fb.js";import"./useId-8fA2FEQ7.js";import"./Title-CZPbpX57.js";import"./Card-CguidB0y.js";import"./Text-BXzCDQWx.js";import"./Tag-CNYCuRiR.js";import"./ExpandablePanel-DKPDsT4z.js";import"./useAnimatedHeightBetween-C37k-Jah.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-V-xTCR8e.js";import"./Expander-onGXIMkB.js";import"./ChevronDownIcon-CAoS3Lps.js";import"./Icon-B1y8i4aw.js";import"./ChevronUpIcon-Bbuyklpz.js";import"./ListItem-CGuttq3g.js";import"./Label-D7ox0h9w.js";import"./SupportLabel-BeIXxTAL.js";import"./SuccessIcon-DtwhEEm3.js";import"./WarningIcon-BlBjjWkR.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
