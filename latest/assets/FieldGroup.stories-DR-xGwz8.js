import{r as p,j as i}from"./iframe-BNTM7QNk.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-B3um8iOa.js";import{CheckboxStory as c}from"./Checkbox.stories-C8M5ikKr.js";import d from"./Help.stories-BLCfARcr.js";import k from"./RadioButton.stories-CfViWJif.js";import{RadioPanel as u}from"./RadioPanel.stories-D6NnpfST.js";import{F as g}from"./FieldGroup-CnR6b16f.js";import{C as h}from"./Checkbox-BXnREtmh.js";import{R as b}from"./RadioPanel-BbNu368o.js";import{H as x}from"./Help-G2QNixHJ.js";import{R as C}from"./RadioButton-BqpN-gv7.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-C_kCj_K7.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-CZru8Rsq.js";import"./SlotComponent-B3IreBo3.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Dy2Ap-7b.js";import"./usePreviousValue-CQUDBj0d.js";import"./Loader-Bs_CHLIS.js";import"./useDelayedRender-c1SbREJj.js";import"./useId-CEWzdAbG.js";import"./Label-H87qCBOX.js";import"./SupportLabel-Buu1us_O.js";import"./SuccessIcon-Cc09YNqk.js";import"./Icon-KJATRPzR.js";import"./WarningIcon-CUHB-9H1.js";import"./Text-MTmjkELZ.js";import"./BaseRadioButton.stories-DmyOYvso.js";import"./BaseRadioButton-CNP6F931.js";import"./Title-D__i8dST.js";import"./Card-BuxAkceK.js";import"./Tag-B7nZDWPO.js";import"./ExpandablePanel-Bx2Tcl5h.js";import"./useAnimatedHeightBetween-CPAw7egr.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DKQWS3di.js";import"./Expander-Dh-z0gbS.js";import"./ChevronDownIcon-CT12bMYC.js";import"./ChevronUpIcon-DJ5g-Bc3.js";import"./ListItem-Bi3hh8sC.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
