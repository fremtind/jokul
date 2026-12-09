import{r as p,j as s}from"./iframe-CJVxPNy1.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-CoMpAzkn.js";import{CheckboxStory as c}from"./Checkbox.stories-BN6_AD18.js";import k from"./Help.stories-99fRyNYO.js";import u from"./RadioButton.stories-C5N8AXB8.js";import{RadioPanel as g}from"./RadioPanel.stories-D_jXqB1P.js";import{F as h}from"./FieldGroup-C8IIfg0x.js";import{C as b}from"./Checkbox-CjX80ysd.js";import{R as x}from"./RadioPanel-CWObQIUf.js";import{H as C}from"./Help-51d_RTbm.js";import{R as G}from"./RadioButton-DXHXnL-u.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BxDxdbRA.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-CXsre3oI.js";import"./SlotComponent-D6jP_PEi.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Fs2xlRy8.js";import"./usePreviousValue-Bl3pXWki.js";import"./Loader-DLuDgwz-.js";import"./useDelayedRender-BlC7uKYy.js";import"./useId-Bom1ncUs.js";import"./Label-DnNpHy2S.js";import"./SupportLabel-D7ryxZnA.js";import"./SuccessIcon-CBHVksBR.js";import"./Icon-C39JnmoE.js";import"./WarningIcon-CPXBoQe6.js";import"./Text-hDljRKWU.js";import"./BaseRadioButton.stories-hs2IiLW3.js";import"./BaseRadioButton-B65N_Hcy.js";import"./Title-DyoWCXfc.js";import"./Card-Ba8COxRh.js";import"./Tag-MSIjJbWA.js";import"./ExpandablePanel-BX9PAPgu.js";import"./useAnimatedHeightBetween-DaQEzBbs.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-mnyWlKoh.js";import"./Expander-CbG8_SFy.js";import"./ChevronDownIcon-BPORDVNK.js";import"./ChevronUpIcon-Dp5TyD4d.js";import"./ListItem-BTEr_q_z.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
