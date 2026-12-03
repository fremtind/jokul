import{r as p,j as s}from"./iframe-D1DVFyte.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-drj0YYhX.js";import{CheckboxStory as c}from"./Checkbox.stories-CjtjmYXK.js";import k from"./Help.stories-CG4G1aeH.js";import u from"./RadioButton.stories-BhuXEnTR.js";import{RadioPanel as g}from"./RadioPanel.stories-iHP-VFkL.js";import{F as h}from"./FieldGroup-CaLTkWA6.js";import{C as b}from"./Checkbox-BJSjRMf2.js";import{R as x}from"./RadioPanel-FW2mBSWt.js";import{H as C}from"./Help-BLFvGhF_.js";import{R as G}from"./RadioButton-6n7CqFJ-.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DEvEiDTm.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-Cf83TlrN.js";import"./SlotComponent-CBKWYIsa.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CJ68KzD2.js";import"./usePreviousValue-C-t8UaQ8.js";import"./Loader-MUFbFGqZ.js";import"./useDelayedRender-BMiKh7VU.js";import"./useId-B1xHN-Uj.js";import"./Label-DvSKj5qc.js";import"./SupportLabel-D8DXdyIF.js";import"./SuccessIcon-DDW5t2xJ.js";import"./Icon-Dq_jy3nn.js";import"./WarningIcon-BApnF9nw.js";import"./Text-B1bJTzFt.js";import"./BaseRadioButton.stories-DsuEvW-Q.js";import"./BaseRadioButton-DDMicORC.js";import"./Title-DQPcWHT-.js";import"./Card-CH0K7NvS.js";import"./Tag-CeJis5ra.js";import"./ExpandablePanel-CNVzMHjm.js";import"./useAnimatedHeightBetween-Cjl9NhbV.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-iqTHWvmX.js";import"./Expander-Dmg_tK5k.js";import"./ChevronDownIcon-CbEfVulh.js";import"./ChevronUpIcon-eBhXq8W8.js";import"./ListItem-CcSujW_C.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
