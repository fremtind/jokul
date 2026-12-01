import{r as p,j as s}from"./iframe-DlInysFO.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-DPnOJpcV.js";import{CheckboxStory as c}from"./Checkbox.stories-DnzOSsX8.js";import k from"./Help.stories-C3RbAJec.js";import u from"./RadioButton.stories-D-aDPjiG.js";import{RadioPanel as g}from"./RadioPanel.stories-Dm6XaUIa.js";import{F as h}from"./FieldGroup-DnvTo0f7.js";import{C as b}from"./Checkbox-BWgOgL6U.js";import{R as x}from"./RadioPanel-DtQGnzWZ.js";import{H as C}from"./Help-B8mF0cbD.js";import{R as G}from"./RadioButton-Cx-8G9Gv.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-B9cwuaEA.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-icPtXWSt.js";import"./SlotComponent-TgO7jqNW.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DZgCCBC-.js";import"./usePreviousValue-CbTKkbf4.js";import"./Loader-BoockTrR.js";import"./useDelayedRender-CkqH5UJs.js";import"./useId-DDnC_jUF.js";import"./Label-CkQPtATZ.js";import"./SupportLabel-DfUz_ybu.js";import"./SuccessIcon-CZ9JhNPv.js";import"./Icon-CmMQyvuV.js";import"./WarningIcon-B6Hy4fde.js";import"./Text-BUknoTFW.js";import"./BaseRadioButton.stories-BYL2xcyy.js";import"./BaseRadioButton-Ckx_3XiP.js";import"./Title-RfvSfTqA.js";import"./Card-6y7Xvq5p.js";import"./Tag-Cwnt6JTx.js";import"./ExpandablePanel-sde0FBgA.js";import"./useAnimatedHeightBetween-QwHUtM-t.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-D5sMIqaR.js";import"./Expander-Dk4qFnSY.js";import"./ChevronDownIcon-DRayvTD5.js";import"./ChevronUpIcon-CJZQwVGf.js";import"./ListItem-Pb6MzsGH.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
