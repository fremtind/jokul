import{r as p,j as s}from"./iframe-D26Jjj4L.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-BmDrDh0h.js";import{CheckboxStory as c}from"./Checkbox.stories-B6Km1MGI.js";import k from"./Help.stories-DIZhxrGp.js";import u from"./RadioButton.stories-oI1ZSWuz.js";import{RadioPanel as g}from"./RadioPanel.stories-C5WqQV4A.js";import{F as h}from"./FieldGroup-hjMSTQRa.js";import{C as b}from"./Checkbox-DFayY3NQ.js";import{R as x}from"./RadioPanel-DpaULqq0.js";import{H as C}from"./Help-BD64dDSc.js";import{R as G}from"./RadioButton-C62UXrm3.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BbjbDamj.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-DQqth1g_.js";import"./SlotComponent-CZTObbjr.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DgaEOynx.js";import"./usePreviousValue-Dyrg-rbR.js";import"./Loader-BvsT0iF7.js";import"./useDelayedRender-bXjOY465.js";import"./useId-CvMGsxhS.js";import"./Label-CZTh8ue3.js";import"./SupportLabel-Cf49TmOS.js";import"./SuccessIcon-BXHuaVVS.js";import"./Icon-dw5g6O1Y.js";import"./WarningIcon-Cn8nawaJ.js";import"./Text-BiQV2E5j.js";import"./BaseRadioButton.stories-BUjw7Ys7.js";import"./BaseRadioButton-BkQAsyWb.js";import"./Title-vkU-T7Cx.js";import"./Card-l7YbtsQM.js";import"./Tag-VTGGLEe0.js";import"./ExpandablePanel-BXDhPWRf.js";import"./useAnimatedHeightBetween-Du5LIAef.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DtCMH2jA.js";import"./Expander-CphbctFI.js";import"./ChevronDownIcon-Dng9u0PF.js";import"./ChevronUpIcon-CHgQ8bgB.js";import"./ListItem-rRky68A5.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
