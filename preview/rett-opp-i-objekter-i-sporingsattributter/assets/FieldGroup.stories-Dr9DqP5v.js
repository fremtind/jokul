import{r as p,j as s}from"./iframe-DN86P5Yg.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-CMoM2EPI.js";import{CheckboxStory as c}from"./Checkbox.stories-p2xPrZni.js";import k from"./Help.stories-DbRp7qj4.js";import u from"./RadioButton.stories-sjkBhM62.js";import{RadioPanel as g}from"./RadioPanel.stories-CVnlWT5Y.js";import{F as h}from"./FieldGroup-BPE42YSf.js";import{C as b}from"./Checkbox-S21ny7cz.js";import{R as x}from"./RadioPanel-vdG5a7Vg.js";import{H as C}from"./Help-ql3fMG98.js";import{R as G}from"./RadioButton-DaJWZVee.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BYtS7gqu.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-D1AY_9uj.js";import"./SlotComponent-DfVkCaj3.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DM_Ukjaw.js";import"./usePreviousValue-CCIBV8EX.js";import"./Loader-B6V5Vb44.js";import"./useDelayedRender-CscTWjOK.js";import"./useId-Bfehxc8_.js";import"./Label-lyMmsHrO.js";import"./SupportLabel-DzKQMoSt.js";import"./SuccessIcon-CmeOrIfU.js";import"./Icon-mgWRX-IU.js";import"./WarningIcon-DdksBwC5.js";import"./Text-DugnEsYm.js";import"./BaseRadioButton.stories-Dbyue4Xq.js";import"./BaseRadioButton-CVPwn5Rk.js";import"./Title-DyzE18G8.js";import"./Card-CUsSIew_.js";import"./Tag-CD5X_Pp1.js";import"./ExpandablePanel-4UpAz7Od.js";import"./useAnimatedHeightBetween-Ba0cqzU-.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-IiIbo76I.js";import"./Expander-GfGZUhqT.js";import"./ChevronDownIcon-tAWWodTL.js";import"./ChevronUpIcon-4kC37W9n.js";import"./ListItem-B9lLwqOL.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
