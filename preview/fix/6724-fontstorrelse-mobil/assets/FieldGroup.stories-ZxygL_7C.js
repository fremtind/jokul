import{r as p,j as s}from"./iframe-B0q4f_IS.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-DNlneZF_.js";import{CheckboxStory as c}from"./Checkbox.stories-BqjjHhXf.js";import k from"./Help.stories-DDigcgt3.js";import u from"./RadioButton.stories-D8PpVivj.js";import{RadioPanel as g}from"./RadioPanel.stories-rMxFvVZW.js";import{F as h}from"./FieldGroup-cu4UZ_yH.js";import{C as b}from"./Checkbox-BU7ar6vW.js";import{R as x}from"./RadioPanel-DMWI2heW.js";import{H as C}from"./Help-DCjUmpKM.js";import{R as G}from"./RadioButton-DxpDrtz1.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-ULLv2TVR.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-CICmcqAA.js";import"./SlotComponent-CH_d7myb.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BGPSId4U.js";import"./usePreviousValue-DiCGx5W_.js";import"./Loader-DB4mqcyK.js";import"./useDelayedRender-CBRe07PY.js";import"./useId-Dyc30O0M.js";import"./Label-CGx7h3ZO.js";import"./SupportLabel-peO6c180.js";import"./SuccessIcon-k6GdC_bg.js";import"./Icon-Dp4HLVeo.js";import"./WarningIcon-DeTCQHP8.js";import"./Text-B0VoRMDy.js";import"./BaseRadioButton.stories-CtfZNXYj.js";import"./BaseRadioButton-B3DGDFsO.js";import"./Title-DGulgqRX.js";import"./Card-E9oFWJjW.js";import"./Tag-BNDSL1Vo.js";import"./ExpandablePanel-zFG1Y1ZA.js";import"./useAnimatedHeightBetween-BZvGIowD.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CBO4user.js";import"./Expander-DOPFVGVl.js";import"./ChevronDownIcon-DCPhIxih.js";import"./ChevronUpIcon-C9o0NcKW.js";import"./ListItem-Bx5n7znQ.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
