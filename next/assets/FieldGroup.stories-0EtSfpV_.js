import{r as p,j as s}from"./iframe-3xsCMuyW.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-ZqbLhfQo.js";import{CheckboxStory as c}from"./Checkbox.stories-DHF3WtIj.js";import k from"./Help.stories-4psqZaHl.js";import u from"./RadioButton.stories-BULxrMIx.js";import{RadioPanel as g}from"./RadioPanel.stories-BOjMfUjy.js";import{F as h}from"./FieldGroup-DH-7rmur.js";import{C as b}from"./Checkbox-CPR1A3mV.js";import{R as x}from"./RadioPanel-o4IHFRqS.js";import{H as C}from"./Help-CkCgSqpC.js";import{R as G}from"./RadioButton-C0neeG_X.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-MnAjvS04.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-DpN5QmXx.js";import"./SlotComponent-CCQe5LkQ.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Cq1cMrup.js";import"./usePreviousValue-BuiKFjLm.js";import"./Loader-Ca45gFQq.js";import"./useDelayedRender-BYfeSGQD.js";import"./useId-C03dqTvd.js";import"./Label-3NjXecGE.js";import"./SupportLabel-DSLHNpx8.js";import"./SuccessIcon-_-ZikuWk.js";import"./Icon-ribshx-Y.js";import"./WarningIcon-C2D2MWKV.js";import"./Text-BpDpHmbo.js";import"./BaseRadioButton.stories-D7fOnXkt.js";import"./BaseRadioButton-CWQ1WRdV.js";import"./Title-B2GQDYEp.js";import"./Card-D6P7OMaC.js";import"./Tag-B0sBl_ij.js";import"./ExpandablePanel-DRoI4SAR.js";import"./useAnimatedHeightBetween-CtTcuZnr.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-BEhPHhKS.js";import"./Expander-DCiXNmIz.js";import"./ChevronDownIcon-DoVjlKxV.js";import"./ChevronUpIcon-DtNRvymC.js";import"./ListItem-Ddhzx8Yt.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
