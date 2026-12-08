import{r as p,j as s}from"./iframe-D5GMh2EJ.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-DobQsbxv.js";import{CheckboxStory as c}from"./Checkbox.stories-o23Tgl9n.js";import k from"./Help.stories-C3El18gd.js";import u from"./RadioButton.stories-4n3KeI31.js";import{RadioPanel as g}from"./RadioPanel.stories-DjG2LetR.js";import{F as h}from"./FieldGroup-DW_wYHoC.js";import{C as b}from"./Checkbox-zSUh9oqe.js";import{R as x}from"./RadioPanel-D-HjT7DI.js";import{H as C}from"./Help-CieQuazR.js";import{R as G}from"./RadioButton-D1h_A5jr.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-JVLBD55L.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-iqIxl_S7.js";import"./SlotComponent-ByKlN8nM.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BIgaz4ML.js";import"./usePreviousValue-ba7EdgW2.js";import"./Loader-Ck-Qdtja.js";import"./useDelayedRender-CTAQEm_S.js";import"./useId-BrXyqsg9.js";import"./Label-CtApHqNz.js";import"./SupportLabel-BRe4dHS7.js";import"./SuccessIcon-B67S17yR.js";import"./Icon-BsX1wY2y.js";import"./WarningIcon-ByxIN8Ig.js";import"./Text-J1TH0tN4.js";import"./BaseRadioButton.stories-CkhsiFn2.js";import"./BaseRadioButton-Ca2_uWVN.js";import"./Title-hDfbicUt.js";import"./Card-MV5CACOZ.js";import"./Tag-ChQM_2IO.js";import"./ExpandablePanel-g_dJaOuu.js";import"./useAnimatedHeightBetween-CPbWgXGO.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CnPvH75F.js";import"./Expander-BtRvF6aW.js";import"./ChevronDownIcon-IjBnI71Z.js";import"./ChevronUpIcon-BP0FE7Pe.js";import"./ListItem-DJum5t6e.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
