import{r as p,j as s}from"./iframe-CUlvgSpu.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-Cs8BYJxH.js";import{CheckboxStory as c}from"./Checkbox.stories-Bt33oHtJ.js";import k from"./Help.stories-sGnO9MYU.js";import u from"./RadioButton.stories-C45dLS9b.js";import{RadioPanel as g}from"./RadioPanel.stories-BOsw-_z5.js";import{F as h}from"./FieldGroup-DBnXGBMx.js";import{C as b}from"./Checkbox-Bw7gRP5L.js";import{R as x}from"./RadioPanel-DtpfQ4KX.js";import{H as C}from"./Help-CYesQv2Y.js";import{R as G}from"./RadioButton-i3ZoePAI.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BTE5MhbW.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-BUGXqhQh.js";import"./SlotComponent-WGbz34zZ.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DVzF9Shl.js";import"./usePreviousValue-DnrDQkIa.js";import"./Loader-6qI7KDyt.js";import"./useDelayedRender-Dtfk1cOy.js";import"./useId-J7fp24ZQ.js";import"./Label-Bils-GgA.js";import"./SupportLabel-ruzXiQAu.js";import"./SuccessIcon-BUhNqg4V.js";import"./Icon-C-uIAJZD.js";import"./WarningIcon-mm3QMdpj.js";import"./Text-C3-eDfuO.js";import"./BaseRadioButton.stories-y3LJ-m4I.js";import"./BaseRadioButton-0L5e5lRp.js";import"./Title-Ca2ZWcXK.js";import"./Card-DEXcf_mo.js";import"./Tag-B19EPBrM.js";import"./ExpandablePanel-BItA3Hu8.js";import"./useAnimatedHeightBetween-CAYhTArH.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-6azhGYwD.js";import"./Expander-FdsqTeOl.js";import"./ChevronDownIcon-aYzgMewD.js";import"./ChevronUpIcon-CX2TNOVJ.js";import"./ListItem-1iYfDZr5.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
