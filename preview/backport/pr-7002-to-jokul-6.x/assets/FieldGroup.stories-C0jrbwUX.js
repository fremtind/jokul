import{r as p,j as i}from"./iframe-C3P9YKfw.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-DpgT_BGg.js";import{CheckboxStory as c}from"./Checkbox.stories-CraZGHsM.js";import d from"./Help.stories-BVbT9fKW.js";import k from"./RadioButton.stories-BZ5cpiVn.js";import{RadioPanel as u}from"./RadioPanel.stories-CL_0hsax.js";import{F as g}from"./FieldGroup-03OtsnFG.js";import{C as h}from"./Checkbox-DTh1eMAW.js";import{R as b}from"./RadioPanel-BF_LZ7gf.js";import{H as x}from"./Help-Dqo501Xg.js";import{R as C}from"./RadioButton-BIbnyd8F.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CHIATqJC.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-C2ED87bJ.js";import"./SlotComponent-C2-meuUO.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CHkMZ5kW.js";import"./usePreviousValue-CEi9Die6.js";import"./Loader-DlG2_GM0.js";import"./useDelayedRender-BOXrjuOc.js";import"./useId-D5SAhRjk.js";import"./Label-WiKv0_nh.js";import"./SupportLabel-BKSWkVuC.js";import"./SuccessIcon-IMZdF89z.js";import"./Icon-Rky1J3jM.js";import"./WarningIcon-CS6ceJPP.js";import"./Text-DCHiLJig.js";import"./BaseRadioButton.stories-DOhDb6zg.js";import"./BaseRadioButton-BjR2QYQz.js";import"./Title-D-3hJAoz.js";import"./Card-B2qTtF5r.js";import"./Tag-CF75Icgn.js";import"./ExpandablePanel-Duynviu7.js";import"./useAnimatedHeightBetween-DNNdey5h.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-d0n475C4.js";import"./Expander-AG-2k5bk.js";import"./ChevronDownIcon-BpohjPcL.js";import"./ChevronUpIcon-C_Xt20Np.js";import"./ListItem-BlbV8FEn.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
