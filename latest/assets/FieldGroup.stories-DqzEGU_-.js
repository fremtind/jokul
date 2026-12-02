import{r as p,j as i}from"./iframe-B6hzmPbo.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-Cl5WEHpi.js";import{CheckboxStory as c}from"./Checkbox.stories-BFniFtRh.js";import d from"./Help.stories-CsCJdC-6.js";import k from"./RadioButton.stories-WjoTyXDW.js";import{RadioPanel as u}from"./RadioPanel.stories-bMei4-io.js";import{F as g}from"./FieldGroup-CwHWZy4W.js";import{C as h}from"./Checkbox-CmpNBJBo.js";import{R as b}from"./RadioPanel-CE62i42F.js";import{H as x}from"./Help-twgy5j8i.js";import{R as C}from"./RadioButton-M6R5R-4a.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CczEdwuM.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-9Gz2C56I.js";import"./SlotComponent-BgfV7jbg.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-B0j_zz6u.js";import"./usePreviousValue-fhaPL2Ng.js";import"./Loader-CC6VoSqG.js";import"./useDelayedRender-ChJkBIf1.js";import"./useId-DnRqJxIL.js";import"./Label-D66mcIJh.js";import"./SupportLabel-BbBSPtiM.js";import"./SuccessIcon-CEE9AJOx.js";import"./Icon-BC2LbSe-.js";import"./WarningIcon-Blf4L_hv.js";import"./Text-DyQHOOcs.js";import"./BaseRadioButton.stories-dS172X2i.js";import"./BaseRadioButton-C9Jt_yoH.js";import"./Title-CqkEUMeP.js";import"./Card-bA0g11Rn.js";import"./Tag-B8GJ_xVo.js";import"./ExpandablePanel-YFvPxJUN.js";import"./useAnimatedHeightBetween-DBbjrySj.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-Dun9zYf8.js";import"./Expander-BEipLuRe.js";import"./ChevronDownIcon-BKJElXbI.js";import"./ChevronUpIcon-B__JBTyl.js";import"./ListItem-D4cCMcNw.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
