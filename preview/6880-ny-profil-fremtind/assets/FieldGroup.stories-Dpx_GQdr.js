import{r as p,j as s}from"./iframe-e6M-RPRr.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-D3EoWi4_.js";import{CheckboxStory as c}from"./Checkbox.stories-B-6yav7m.js";import k from"./Help.stories-B_MTUzNZ.js";import u from"./RadioButton.stories-C0uzjEz0.js";import{RadioPanel as g}from"./RadioPanel.stories-KKZkMdDG.js";import{F as h}from"./FieldGroup-C9BYWMGD.js";import{C as b}from"./Checkbox-KfQr97qz.js";import{R as x}from"./RadioPanel-COmu4bc7.js";import{H as C}from"./Help-Dp3sfC9l.js";import{R as G}from"./RadioButton-DHCCyEmP.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CqsRymdK.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-Z7CRBfsy.js";import"./SlotComponent-B41rQo1O.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Bp0-gRQV.js";import"./usePreviousValue-ByPwUB50.js";import"./Loader-BO_Grody.js";import"./useDelayedRender-Cjbik1PZ.js";import"./useId-C30MYml5.js";import"./Label-DegQWQOX.js";import"./SupportLabel-Eg_swgI-.js";import"./SuccessIcon-D_OWjols.js";import"./Icon-BdXH3wSo.js";import"./WarningIcon-XX39QxW3.js";import"./Text-B7w3CADE.js";import"./BaseRadioButton.stories-rQ7YRi9H.js";import"./BaseRadioButton-CuxvajJ0.js";import"./Title-WoxK-Xu4.js";import"./Card-BD1CT0Rd.js";import"./Tag-kw6JAEV1.js";import"./ExpandablePanel-DFMEkx-C.js";import"./useAnimatedHeightBetween-Tr9o3KzF.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DjmJxLGM.js";import"./Expander-OOrK8ey5.js";import"./ChevronDownIcon-Cv9VkbpF.js";import"./ChevronUpIcon-CZPDtf3a.js";import"./ListItem-Dy7T-Jrd.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
