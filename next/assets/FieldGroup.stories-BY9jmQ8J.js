import{r as p,j as s}from"./iframe-Hky9WVy-.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-MfPun1jZ.js";import{CheckboxStory as c}from"./Checkbox.stories-DcORTSCv.js";import k from"./Help.stories-Cil8OnH-.js";import u from"./RadioButton.stories-BG6XazsP.js";import{RadioPanel as g}from"./RadioPanel.stories-DZ7YiBDY.js";import{F as h}from"./FieldGroup-DVXlvV4V.js";import{C as b}from"./Checkbox-BO8uKXE-.js";import{R as x}from"./RadioPanel-Bk5GnQXD.js";import{H as C}from"./Help-wWUv2Pcd.js";import{R as G}from"./RadioButton-BcSsfO6Q.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-DR_DD4-Q.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-BOITS_IM.js";import"./SlotComponent-CsRZKh_m.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-Ba_FM2wD.js";import"./usePreviousValue-CsB0EC9W.js";import"./Loader-D3kqfXl4.js";import"./useDelayedRender-AAOBwaRw.js";import"./useId-DYeo3Yic.js";import"./Label-DOH0po37.js";import"./SupportLabel-DQoP0Hus.js";import"./SuccessIcon-DM2QoWoM.js";import"./Icon-lq8Ufas3.js";import"./WarningIcon-pJjZZhoO.js";import"./Text-Cv2SNy3z.js";import"./BaseRadioButton.stories-B8p7UNq8.js";import"./BaseRadioButton-BIAlTl26.js";import"./Title-CgRY5f12.js";import"./Card-Du7guuHf.js";import"./Tag-kBT7qnj-.js";import"./ExpandablePanel-DJC5dlZI.js";import"./useAnimatedHeightBetween-BoR2xrW6.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CGZsxFkt.js";import"./Expander-77Fq6sCB.js";import"./ChevronDownIcon-xC_S4cpf.js";import"./ChevronUpIcon-Dpurmb0E.js";import"./ListItem-Cn4hwhsy.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
