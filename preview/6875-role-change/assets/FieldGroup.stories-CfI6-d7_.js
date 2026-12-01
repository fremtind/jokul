import{r as p,j as s}from"./iframe-CNKjSvK-.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-38c_brnE.js";import{CheckboxStory as c}from"./Checkbox.stories-CQ5v04jW.js";import k from"./Help.stories-CcVmU6pi.js";import u from"./RadioButton.stories-D42ny_3C.js";import{RadioPanel as g}from"./RadioPanel.stories-DMOu5-R9.js";import{F as h}from"./FieldGroup-aHbM0fbr.js";import{C as b}from"./Checkbox-DxUZF4OL.js";import{R as x}from"./RadioPanel-CQg6H0zl.js";import{H as C}from"./Help-CUAbwf3c.js";import{R as G}from"./RadioButton-C2vsznPs.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CDBySE2j.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-BXkectSd.js";import"./SlotComponent-D0TK4IQx.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DJvIjFxJ.js";import"./usePreviousValue-LCG-suk9.js";import"./Loader-BtEyxlGz.js";import"./useDelayedRender-Vo-_4aJa.js";import"./useId-BFJ4x06u.js";import"./Label-DK1kn6ag.js";import"./SupportLabel-D8Qtr_Gl.js";import"./SuccessIcon-BsQwQ-8-.js";import"./Icon-CJw9RZXC.js";import"./WarningIcon-BL2Sc7gb.js";import"./Text-D5GaB0Qh.js";import"./BaseRadioButton.stories-C_bTmGYs.js";import"./BaseRadioButton-DLAgNDCb.js";import"./Title-BvgeWS82.js";import"./Card-BjB99j3A.js";import"./Tag-DcRZ16dU.js";import"./ExpandablePanel-s-2EUMGB.js";import"./useAnimatedHeightBetween-BX42Va06.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-BqWPzY6W.js";import"./Expander-CUHb2e_J.js";import"./ChevronDownIcon-BiVVKwN6.js";import"./ChevronUpIcon-Dh-LYVtL.js";import"./ListItem-BH7Ao6mq.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
