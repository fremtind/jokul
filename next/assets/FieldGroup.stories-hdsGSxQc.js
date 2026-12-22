import{r as p,j as s}from"./iframe-D0H_dLYB.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-BlCy89ON.js";import{CheckboxStory as c}from"./Checkbox.stories-DgH94Ma4.js";import k from"./Help.stories-Cz3kI89v.js";import u from"./RadioButton.stories-BwwO1g5j.js";import{RadioPanel as g}from"./RadioPanel.stories-DuRL3J50.js";import{F as h}from"./FieldGroup-CD14BjwT.js";import{C as b}from"./Checkbox-BFCNpufJ.js";import{R as x}from"./RadioPanel-D8i-iTTw.js";import{H as C}from"./Help-D6hJXmWQ.js";import{R as G}from"./RadioButton-DAuSukws.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-rC-uryQT.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-BNtSaxIL.js";import"./SlotComponent-DSYQEnFA.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-XlemAOwB.js";import"./usePreviousValue-Dy0k2-ii.js";import"./Loader-BeYE9TQV.js";import"./useDelayedRender-uFTZUWCW.js";import"./useId-CN9dqRCj.js";import"./Label-BS7sYjqN.js";import"./SupportLabel-BIs_azDS.js";import"./SuccessIcon-SaEI1NZi.js";import"./Icon-C81a3F77.js";import"./WarningIcon-1Cc3GiPq.js";import"./Text-Nyoid9H_.js";import"./BaseRadioButton.stories-D6515SOS.js";import"./BaseRadioButton-Oxqb6mvB.js";import"./Title-DBJqXNNM.js";import"./Card-AyLSVZjB.js";import"./Tag-CmCKZ2E6.js";import"./ExpandablePanel-C9xs_ACl.js";import"./useAnimatedHeightBetween-C2jW-tvj.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-Dgvj2fW5.js";import"./Expander-C73YgKnX.js";import"./ChevronDownIcon-C4754rz8.js";import"./ChevronUpIcon-DGIK6Arn.js";import"./ListItem-Dzsg5IVl.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
