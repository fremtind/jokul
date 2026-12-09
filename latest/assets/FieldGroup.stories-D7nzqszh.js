import{r as p,j as i}from"./iframe-B5V2VMI1.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-BBhKYXPe.js";import{CheckboxStory as c}from"./Checkbox.stories-MvG3jfjJ.js";import d from"./Help.stories-BBsSky8V.js";import k from"./RadioButton.stories-CwphOp3H.js";import{RadioPanel as u}from"./RadioPanel.stories-DpsrJOtf.js";import{F as g}from"./FieldGroup-Bk3h93yf.js";import{C as h}from"./Checkbox-DWlzuX_Z.js";import{R as b}from"./RadioPanel-cwDcH4sG.js";import{H as x}from"./Help-D6qURZJV.js";import{R as C}from"./RadioButton-C74vKV3m.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CYy7vqsW.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-CG9eGCK7.js";import"./SlotComponent-BSN_5WsC.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CvNRtkDi.js";import"./usePreviousValue-BdHCTHJq.js";import"./Loader-BCtjmlBn.js";import"./useDelayedRender-BTJldFB-.js";import"./useId-DSreYACa.js";import"./Label-BND8PRoN.js";import"./SupportLabel-CqbYwt-c.js";import"./SuccessIcon-rG13fvAE.js";import"./Icon-DI30x-W3.js";import"./WarningIcon-DEzZ1b2Z.js";import"./Text-DsTCkd0-.js";import"./BaseRadioButton.stories-CWUkUbbW.js";import"./BaseRadioButton-COrHgJKz.js";import"./Title-BwBXrFYM.js";import"./Card-D_azfK6v.js";import"./Tag-DjUjtf5f.js";import"./ExpandablePanel-DgUoo64w.js";import"./useAnimatedHeightBetween-DQzuG5vS.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-D2UpO7uS.js";import"./Expander-Bc06nUsJ.js";import"./ChevronDownIcon-DoNy-hSH.js";import"./ChevronUpIcon-BQOG_Fit.js";import"./ListItem-BzNDASID.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
