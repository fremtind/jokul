import{r as p,j as s}from"./iframe-BLdwuoUO.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-ymw3ML7z.js";import{CheckboxStory as c}from"./Checkbox.stories-tcrXJn64.js";import k from"./Help.stories-Do6xYjCa.js";import u from"./RadioButton.stories-Cpqci0BI.js";import{RadioPanel as g}from"./RadioPanel.stories-BYF-Kemr.js";import{F as h}from"./FieldGroup-CntwZTzy.js";import{C as b}from"./Checkbox-BThY6UZv.js";import{R as x}from"./RadioPanel-QlIbv4OK.js";import{H as C}from"./Help-O1CKvwiW.js";import{R as G}from"./RadioButton-1BfvWGe2.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DzFsPlMg.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-B6Cbji5R.js";import"./SlotComponent-Bm8lWYB1.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CpWLwCfX.js";import"./usePreviousValue-CS-GmXZn.js";import"./Loader-BlEOyb0U.js";import"./useDelayedRender-v9H1i9W-.js";import"./useId-D6og0K1X.js";import"./Label-DedFsQEr.js";import"./SupportLabel-C9uU2Mi1.js";import"./SuccessIcon-D1O2nzli.js";import"./Icon-DLx9X548.js";import"./WarningIcon-DQwpc0uJ.js";import"./Text-DsOBqIwg.js";import"./BaseRadioButton.stories-DiaTgmkn.js";import"./BaseRadioButton-S3MJv9nA.js";import"./Title-Dv1AWk8H.js";import"./Card-BKl_5qa2.js";import"./Tag-CDcpYAm7.js";import"./ExpandablePanel-CrY-kJOp.js";import"./useAnimatedHeightBetween-tBs62pwI.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CuM948O9.js";import"./Expander-DyiQy7ey.js";import"./ChevronDownIcon-BZxNg31Z.js";import"./ChevronUpIcon-Zt_EKq-J.js";import"./ListItem-D31jv69A.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
