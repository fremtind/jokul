import{r as p,j as s}from"./iframe-DYE_Snhv.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-DyO4wQ8I.js";import{CheckboxStory as c}from"./Checkbox.stories-QFAfBKX6.js";import k from"./Help.stories-B59ngQy0.js";import u from"./RadioButton.stories-BwJeAVKc.js";import{RadioPanel as g}from"./RadioPanel.stories-BGHn_8-k.js";import{F as h}from"./FieldGroup-CZroERAQ.js";import{C as b}from"./Checkbox-juzoNmoC.js";import{R as x}from"./RadioPanel-BJJph9Xd.js";import{H as C}from"./Help-Mp6mNrcU.js";import{R as G}from"./RadioButton-CpMu9LI0.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BRP-QFTh.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-CS07pzTI.js";import"./SlotComponent-BX2FtziN.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-5jRoGIUM.js";import"./usePreviousValue-DKo4kJ1n.js";import"./Loader-CJ6zSMOH.js";import"./useDelayedRender-XC4qQUqW.js";import"./useId-3kANLAhN.js";import"./Label-BLWRstS_.js";import"./SupportLabel-DDNudMp2.js";import"./SuccessIcon-DqxIMU7d.js";import"./Icon-1M4CtH2N.js";import"./WarningIcon-CTXVxOMX.js";import"./Text-D-fV_d7d.js";import"./BaseRadioButton.stories-CtcyRlvP.js";import"./BaseRadioButton-B0SPlM5Y.js";import"./Title-NdrRWxrG.js";import"./Card-CCXoicSg.js";import"./Tag-Btb4N5cR.js";import"./ExpandablePanel-DKMaNEgU.js";import"./useAnimatedHeightBetween-C1ShGSQz.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DbCZSZkD.js";import"./Expander-CfPW69W3.js";import"./ChevronDownIcon-CeDlJNEK.js";import"./ChevronUpIcon-DojctdqS.js";import"./ListItem-Cpj-p4n_.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
