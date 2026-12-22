import{r as p,j as s}from"./iframe-Ba3tnhS0.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-Bz4AYkib.js";import{CheckboxStory as c}from"./Checkbox.stories-BfB5MCxA.js";import k from"./Help.stories-BZx3YUv3.js";import u from"./RadioButton.stories-DWnQ3XfW.js";import{RadioPanel as g}from"./RadioPanel.stories-QOrOQ4c4.js";import{F as h}from"./FieldGroup-2claGPt5.js";import{C as b}from"./Checkbox-C8JYGjG0.js";import{R as x}from"./RadioPanel-elU5qskr.js";import{H as C}from"./Help-CU3Bul9W.js";import{R as G}from"./RadioButton-Cx8t-Icj.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DLG3xCzb.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-eQOOonKc.js";import"./SlotComponent-IF78eIWy.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-B8S_ohew.js";import"./usePreviousValue-CXqnzQsM.js";import"./Loader-BI0QAmCQ.js";import"./useDelayedRender-EIlQ69Y_.js";import"./useId-CMHrGC6c.js";import"./Label-Q_zeo2qY.js";import"./SupportLabel-BVqYuN9f.js";import"./SuccessIcon-Dnt44Su7.js";import"./Icon-DgQt7KxH.js";import"./WarningIcon-BjCVBBVB.js";import"./Text-B36fr0xl.js";import"./BaseRadioButton.stories-BADIf9qI.js";import"./BaseRadioButton-I1cByFyg.js";import"./Title-CD9zCbFU.js";import"./Card-CifX4haT.js";import"./Tag-CTEaD2Dy.js";import"./ExpandablePanel-BuSlZ8ln.js";import"./useAnimatedHeightBetween-BOTErAAg.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-BvheRLZz.js";import"./Expander-CyLJFcbe.js";import"./ChevronDownIcon-BBiF9Ial.js";import"./ChevronUpIcon-DwuWDSrh.js";import"./ListItem-Czbk--3_.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
