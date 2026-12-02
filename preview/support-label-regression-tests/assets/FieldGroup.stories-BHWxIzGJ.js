import{r as p,j as s}from"./iframe-C_49XYRF.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-DFY0bFWR.js";import{CheckboxStory as c}from"./Checkbox.stories-D2Ca_Ps_.js";import k from"./Help.stories-B-LH5b9o.js";import u from"./RadioButton.stories-DuoQo0GX.js";import{RadioPanel as g}from"./RadioPanel.stories-Dzf8fHC1.js";import{F as h}from"./FieldGroup-DyXTrHeS.js";import{C as b}from"./Checkbox-CihkvlIQ.js";import{R as x}from"./RadioPanel-CpfSmLDa.js";import{H as C}from"./Help-D0DZf_s2.js";import{R as G}from"./RadioButton-CQ24421J.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BdP1YdkQ.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-BUrfvRP5.js";import"./SlotComponent-CnWoblkF.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-wMoY48W0.js";import"./usePreviousValue-Db_L7wJH.js";import"./Loader-BCVvD5sg.js";import"./useDelayedRender-Dm7J5YgI.js";import"./useId-BviuSNre.js";import"./Label-Dw71uiLv.js";import"./SupportLabel-DLvYp8Fx.js";import"./SuccessIcon-DJpLJ5tv.js";import"./Icon-BfiZtkUj.js";import"./WarningIcon-DoHp1BEo.js";import"./Text-4GrbtlHX.js";import"./BaseRadioButton.stories-Dinh4Olv.js";import"./BaseRadioButton-DmJVgvH6.js";import"./Title-kxjDIIIr.js";import"./Card-DWgClNEJ.js";import"./Tag-My8Wv4UM.js";import"./ExpandablePanel-C6FURqeC.js";import"./useAnimatedHeightBetween-BmG4_1Jd.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DZmtdayh.js";import"./Expander-BJ7h8HZU.js";import"./ChevronDownIcon-C_BKWoZh.js";import"./ChevronUpIcon-CH4XJO1L.js";import"./ListItem-BYy-Rn2v.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
