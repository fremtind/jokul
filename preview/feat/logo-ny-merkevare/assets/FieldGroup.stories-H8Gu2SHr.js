import{r as p,j as s}from"./iframe-ihJi24Xa.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-CGD4Dg1s.js";import{CheckboxStory as c}from"./Checkbox.stories-CR2Wou31.js";import k from"./Help.stories-Dvnxhxxm.js";import u from"./RadioButton.stories-IUIX9yHi.js";import{RadioPanel as g}from"./RadioPanel.stories-uZ_kkaat.js";import{F as h}from"./FieldGroup-BBd1YTtR.js";import{C as b}from"./Checkbox-BRPIoy7s.js";import{R as x}from"./RadioPanel-724ZGinR.js";import{H as C}from"./Help-MZi6U9wm.js";import{R as G}from"./RadioButton--aO0OkMf.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-omdSUSn1.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-LJRK2--d.js";import"./SlotComponent-B_IJpVTz.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DNa_m2FQ.js";import"./usePreviousValue-B4racfVR.js";import"./Loader-DwD8fWZR.js";import"./useDelayedRender-DCZzvdlQ.js";import"./useId-Ccl8ak6q.js";import"./Label-75GUjCvt.js";import"./SupportLabel-CKBYiTKm.js";import"./SuccessIcon-4NSsv-Xc.js";import"./Icon-BX2VaDt0.js";import"./WarningIcon-BXSHq5zP.js";import"./Text-cNFXEzC7.js";import"./BaseRadioButton.stories-n2qKxRA_.js";import"./BaseRadioButton-WZWkYBGS.js";import"./Title-vaaboWeD.js";import"./Card-BiQUAglm.js";import"./Tag--bAgzw6_.js";import"./ExpandablePanel-TGgoi2JY.js";import"./useAnimatedHeightBetween-Borj3yKr.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-Cxzt5Fuu.js";import"./Expander-B-ffYqqM.js";import"./ChevronDownIcon-D13TkBMc.js";import"./ChevronUpIcon-Dq0mKn0C.js";import"./ListItem-D6XQTI1Y.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
