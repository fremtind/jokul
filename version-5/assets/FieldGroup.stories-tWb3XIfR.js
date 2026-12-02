import{r as p,j as i}from"./iframe-DGT9dKW8.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-DSNJsHKc.js";import{CheckboxStory as c}from"./Checkbox.stories-ChOB2Owg.js";import d from"./Help.stories-Cz-4rK7K.js";import k from"./RadioButton.stories-IxWxVADx.js";import{RadioPanel as u}from"./RadioPanel.stories-DNFSR1Oq.js";import{F as g}from"./FieldGroup-DEvfUn_m.js";import{C as h}from"./Checkbox--8m8r1le.js";import{R as b}from"./RadioPanel-Cq_pCTkr.js";import{H as x}from"./Help-zdeIwksX.js";import{R as C}from"./RadioButton-DjnYxc5i.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-Bd46ACWZ.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-DFRiJVBu.js";import"./SlotComponent-lP1cXX2g.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-lqZ0Ljah.js";import"./usePreviousValue-CKHYM2GF.js";import"./Loader-Cx52RAMK.js";import"./useDelayedRender-DatSmIjg.js";import"./useId-xHOFqQfC.js";import"./Label-uvo6hsS8.js";import"./SupportLabel-awl-aLPh.js";import"./SuccessIcon-Bz_3odBA.js";import"./Icon-C_JC5Ggl.js";import"./WarningIcon-oqSO0maa.js";import"./Text-DF90p6sd.js";import"./BaseRadioButton.stories-BAXgRa5T.js";import"./BaseRadioButton-B5ZCCgGA.js";import"./Title-DvEqnq6S.js";import"./Card-B32THmfX.js";import"./Tag-BQ6gdjR_.js";import"./ExpandablePanel-s93jg0mi.js";import"./useAnimatedHeightBetween-CrLdSCmJ.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-B25PAzW4.js";import"./Expander-Bus6Byrb.js";import"./ChevronDownIcon-CCRTHTXd.js";import"./ChevronUpIcon-BLSI2Cl5.js";import"./ListItem-CaqyTEja.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
