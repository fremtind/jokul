import{r as p,j as s}from"./iframe-YFxYFjj8.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-BgG2kBIr.js";import{CheckboxStory as c}from"./Checkbox.stories-CBsvlN7C.js";import k from"./Help.stories-CJE-sj8U.js";import u from"./RadioButton.stories-bceuuIFa.js";import{RadioPanel as g}from"./RadioPanel.stories-BKNzZPio.js";import{F as h}from"./FieldGroup-DhexMoqH.js";import{C as b}from"./Checkbox-Bbr_BQXy.js";import{R as x}from"./RadioPanel-cquCbyr4.js";import{H as C}from"./Help-Bhnt41dT.js";import{R as G}from"./RadioButton-BW0sxBiA.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DtQ2-w9F.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-Bj_LIO-S.js";import"./SlotComponent-DEhji8kd.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DeZUdsPn.js";import"./usePreviousValue-lJyXU8By.js";import"./Loader-BUfvuIt1.js";import"./useDelayedRender-kQNCoNq6.js";import"./useId-OhCiMWlS.js";import"./Label-gQso4X1F.js";import"./SupportLabel-BQn0uAVK.js";import"./SuccessIcon-IzJuTIRB.js";import"./Icon-BPAbF_by.js";import"./WarningIcon-OKznIRBK.js";import"./Text-BW8Gp-65.js";import"./BaseRadioButton.stories-BeZlCsbH.js";import"./BaseRadioButton-C7R4hB6k.js";import"./Title-BM-Ld9xj.js";import"./Card-Cj2J_CyA.js";import"./Tag-CqNlWrY7.js";import"./ExpandablePanel-CyzwLEL3.js";import"./useAnimatedHeightBetween-C4hu84yf.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-V7pYYKHm.js";import"./Expander-umzTFYyI.js";import"./ChevronDownIcon-DOi4utl3.js";import"./ChevronUpIcon-BSAbKInm.js";import"./ListItem-DJTR4nrz.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
