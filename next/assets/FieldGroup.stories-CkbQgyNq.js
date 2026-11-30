import{r as p,j as s}from"./iframe-BA5T4ttb.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-Bktgftto.js";import{CheckboxStory as c}from"./Checkbox.stories-BWYZes2M.js";import k from"./Help.stories-CaZUD710.js";import u from"./RadioButton.stories-D-kxmsXK.js";import{RadioPanel as g}from"./RadioPanel.stories-Bb7NUsEu.js";import{F as h}from"./FieldGroup-BbuHSsrm.js";import{C as b}from"./Checkbox-C-Dl-TNK.js";import{R as x}from"./RadioPanel-EhgMaKNt.js";import{H as C}from"./Help-DGqN7cgM.js";import{R as G}from"./RadioButton-Cxl1TPl1.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-B585GmqK.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-DUN_YVh8.js";import"./SlotComponent-2alJMSL5.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-4UgQcQ_a.js";import"./usePreviousValue-BkOxxA5I.js";import"./Loader-DLD2PwHt.js";import"./useDelayedRender-lyuaDi18.js";import"./useId-DMlrsEWI.js";import"./Label-BTnqGsSi.js";import"./SupportLabel-D10Hevok.js";import"./SuccessIcon-DFHXp2Hx.js";import"./Icon-DAY9lO-E.js";import"./WarningIcon-BtBmU75l.js";import"./Text-D_1aaO9Q.js";import"./BaseRadioButton.stories-Bp8X17LN.js";import"./BaseRadioButton-BWPXaMw4.js";import"./Title-QkAxcMqq.js";import"./Card-B3fVkXjw.js";import"./Tag-mRpEdiOe.js";import"./ExpandablePanel-CJBAhKDy.js";import"./useAnimatedHeightBetween-CIaKKewn.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-Dk5OQfef.js";import"./Expander-tb2vLcDz.js";import"./ChevronDownIcon-CgncS5i1.js";import"./ChevronUpIcon-CSVXGSFD.js";import"./ListItem-DvuakUCM.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
