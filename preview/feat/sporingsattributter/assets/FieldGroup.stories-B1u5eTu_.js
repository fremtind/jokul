import{r as p,j as s}from"./iframe-Bu0CDh9h.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-DGbgnNLM.js";import{CheckboxStory as c}from"./Checkbox.stories-DJGAG2aV.js";import k from"./Help.stories-BSPPg_B2.js";import u from"./RadioButton.stories-BzpTyVE9.js";import{RadioPanel as g}from"./RadioPanel.stories-BkO52522.js";import{F as h}from"./FieldGroup-CNZ6Fy6V.js";import{C as b}from"./Checkbox-C_6-cVnc.js";import{R as x}from"./RadioPanel-laPDx3Uf.js";import{H as C}from"./Help-Bihh8Qe5.js";import{R as G}from"./RadioButton-DdAFUgaY.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BHmI6a4z.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-CTERUE8K.js";import"./SlotComponent-BmCehjr9.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Djhd66G8.js";import"./usePreviousValue-weRkC3Pt.js";import"./Loader-BZ3MkBAM.js";import"./useDelayedRender-BGCQuoGc.js";import"./useId-DMfBl75r.js";import"./Label-BfFhjfEn.js";import"./SupportLabel-Bug7g830.js";import"./SuccessIcon-Drh8Kkh2.js";import"./Icon-CCdPl37u.js";import"./WarningIcon-BKaXvZU6.js";import"./Text-BJPEmYhf.js";import"./BaseRadioButton.stories-lS57n-wA.js";import"./BaseRadioButton-DMzHoD3o.js";import"./Title-CPa9DK0p.js";import"./Card-BbMCGC4i.js";import"./Tag-CX5h35yn.js";import"./ExpandablePanel-Bsy4mOJu.js";import"./useAnimatedHeightBetween-KEHDSG-v.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DbGu7h27.js";import"./Expander-CjQBxV2M.js";import"./ChevronDownIcon-CjT65OOR.js";import"./ChevronUpIcon-_PoIcBA2.js";import"./ListItem--clw9Q9E.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
