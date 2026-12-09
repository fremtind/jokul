import{r as p,j as s}from"./iframe-BC2ZqY_V.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-KuID1k9i.js";import{CheckboxStory as c}from"./Checkbox.stories-B8_vN73z.js";import k from"./Help.stories-CT5-yTAx.js";import u from"./RadioButton.stories-JgayCrVN.js";import{RadioPanel as g}from"./RadioPanel.stories-C7SKY_jy.js";import{F as h}from"./FieldGroup-Cpv_TE-S.js";import{C as b}from"./Checkbox-Dd17Wj4B.js";import{R as x}from"./RadioPanel-CgHcuJbj.js";import{H as C}from"./Help-Bo2sQz21.js";import{R as G}from"./RadioButton-Bvs_WI7S.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-GG50jxFZ.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-BXl5lzJV.js";import"./SlotComponent-DrK4_1lB.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CiL89JDl.js";import"./usePreviousValue-C_lF_75r.js";import"./Loader-IRh-1tuI.js";import"./useDelayedRender-DekOiMey.js";import"./useId-BGZmj260.js";import"./Label-CyZpOkDd.js";import"./SupportLabel-CWQb-7I8.js";import"./SuccessIcon-gsc714vs.js";import"./Icon-Cckaeznb.js";import"./WarningIcon-lMJojl9b.js";import"./Text-C2cxn4yr.js";import"./BaseRadioButton.stories-TyzFvSM8.js";import"./BaseRadioButton-pi8fjcOY.js";import"./Title-DBTw9nmW.js";import"./Card-DVDQtZgZ.js";import"./Tag-kDaDVHhq.js";import"./ExpandablePanel-BiH_piTd.js";import"./useAnimatedHeightBetween-CbuvPk2z.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CCohIzWk.js";import"./Expander-XUjI6nE6.js";import"./ChevronDownIcon-B2YtSCiy.js";import"./ChevronUpIcon-CN_3NpJU.js";import"./ListItem-w_UxVkqa.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
