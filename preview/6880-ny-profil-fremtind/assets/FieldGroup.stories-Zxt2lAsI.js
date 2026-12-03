import{r as p,j as s}from"./iframe-BIoxGIS5.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-l7OReeWF.js";import{CheckboxStory as c}from"./Checkbox.stories-Ck5blxKx.js";import k from"./Help.stories-BgVk-6a9.js";import u from"./RadioButton.stories-aeQKPBbA.js";import{RadioPanel as g}from"./RadioPanel.stories-Bxf0eZmZ.js";import{F as h}from"./FieldGroup-DnCiFPoN.js";import{C as b}from"./Checkbox-ByLjsjvz.js";import{R as x}from"./RadioPanel-ClOehZpg.js";import{H as C}from"./Help-DNN9d9Wa.js";import{R as G}from"./RadioButton-D5Sm8yvg.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-XQzDDGzX.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-B1B7IJhf.js";import"./SlotComponent-DYDagbD2.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-D5q9LGoy.js";import"./usePreviousValue-ChRonXty.js";import"./Loader-Bw5fmXkz.js";import"./useDelayedRender-ioSyZbRw.js";import"./useId-DfyulXQj.js";import"./Label-GbwioDpv.js";import"./SupportLabel--Q1P2Qpn.js";import"./SuccessIcon-CUDi3J8l.js";import"./Icon-DZ1ZLh0A.js";import"./WarningIcon-ByaSe6sc.js";import"./Text-B2KI3Sbp.js";import"./BaseRadioButton.stories-BSGoXom0.js";import"./BaseRadioButton-BcxBINM9.js";import"./Title-Cc06DDrw.js";import"./Card-Dej_zQVj.js";import"./Tag-CNxxfjaq.js";import"./ExpandablePanel-D1hGKudv.js";import"./useAnimatedHeightBetween-DWTwbvPH.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-B9hgh4iG.js";import"./Expander-DYNtR6sa.js";import"./ChevronDownIcon-BoN8CGs-.js";import"./ChevronUpIcon-UkEo5-Dg.js";import"./ListItem-Cv3zytOo.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
