import{r as p,j as s}from"./iframe-DcsOGWU-.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-BbTxYzd1.js";import{CheckboxStory as c}from"./Checkbox.stories-srfGgcuF.js";import k from"./Help.stories-BVhS4ArA.js";import u from"./RadioButton.stories-BIyG23z3.js";import{RadioPanel as g}from"./RadioPanel.stories-Cm3AXACn.js";import{F as h}from"./FieldGroup-CVCCiVTS.js";import{C as b}from"./Checkbox-CK-0GE2v.js";import{R as x}from"./RadioPanel-BzrBRqgM.js";import{H as C}from"./Help-CK7RYFPx.js";import{R as G}from"./RadioButton-J-AHRFR7.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CtoOWUZP.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-s2lyMO22.js";import"./SlotComponent-XYAjdv_z.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CoirQ9Ln.js";import"./usePreviousValue-DjtwECEw.js";import"./Loader-CdQcSs1y.js";import"./useDelayedRender-sO-7FIXb.js";import"./useId-swA_AWf9.js";import"./Label-cLRNVvUb.js";import"./SupportLabel-LuuaiSgo.js";import"./SuccessIcon-VX8A3U2Y.js";import"./Icon-C13JWXwp.js";import"./WarningIcon-Dd5Br75D.js";import"./Text-jusx897j.js";import"./BaseRadioButton.stories-BxjLK1Rt.js";import"./BaseRadioButton-ByAtv_Kl.js";import"./Title-Cr3hiM6T.js";import"./Card-Cy1G2Eri.js";import"./Tag-BcwFCGwH.js";import"./ExpandablePanel-dW0XKllb.js";import"./useAnimatedHeightBetween-cGhV5yGn.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-BYl7va1U.js";import"./Expander-Cb8ewd08.js";import"./ChevronDownIcon-5touI9Ae.js";import"./ChevronUpIcon-BJa0HyhT.js";import"./ListItem-5-WoQq5Z.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
