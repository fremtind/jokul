import{r as p,j as i}from"./iframe-D2XXp7pJ.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-Bk8BKrmV.js";import{CheckboxStory as c}from"./Checkbox.stories-62wlFqSx.js";import d from"./Help.stories-cdmo23nj.js";import k from"./RadioButton.stories-DWUh_Pmp.js";import{RadioPanel as u}from"./RadioPanel.stories-BIpNDqbv.js";import{F as g}from"./FieldGroup-zn-gcO_9.js";import{C as h}from"./Checkbox-DGbn2RCe.js";import{R as b}from"./RadioPanel-EGmu4tx1.js";import{H as x}from"./Help-De6UBQNe.js";import{R as C}from"./RadioButton-BFoaa_0y.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BWvGCm3K.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-BjkcH2TO.js";import"./SlotComponent-9oUeBHtd.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Cl_k3xjq.js";import"./usePreviousValue-BqYgk5jb.js";import"./Loader-BCNQcxn3.js";import"./useDelayedRender-B99FKKrw.js";import"./BaseRadioButton.stories-D_S5oUOx.js";import"./BaseRadioButton-Dox07NDx.js";import"./useId-Dl0FmmoJ.js";import"./Title-ByVsuXGo.js";import"./Card-CkhsUt_S.js";import"./Text-Qa13BHnO.js";import"./Tag-CF0mnHvU.js";import"./ExpandablePanel-CVnFmrpF.js";import"./useAnimatedHeightBetween-C9sFC27f.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-BVxx8WQM.js";import"./Expander-wRg-j3_U.js";import"./ChevronDownIcon-D3yzLNjw.js";import"./Icon-CpI9VHtJ.js";import"./ChevronUpIcon-BuzMmKd5.js";import"./ListItem-DV1lbzM2.js";import"./Label-C3_QMBLW.js";import"./SupportLabel-ePWssF4F.js";import"./SuccessIcon-BZ9hyxjx.js";import"./WarningIcon-CMfCkJpM.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
