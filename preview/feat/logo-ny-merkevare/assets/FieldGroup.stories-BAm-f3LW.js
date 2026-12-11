import{r as p,j as s}from"./iframe-DpPaNbof.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-DoBNmU11.js";import{CheckboxStory as c}from"./Checkbox.stories-Bk4-pD3t.js";import k from"./Help.stories-B0rSVz6N.js";import u from"./RadioButton.stories-CaOpm_m0.js";import{RadioPanel as g}from"./RadioPanel.stories-B_QDVM6Z.js";import{F as h}from"./FieldGroup-DW214Kq6.js";import{C as b}from"./Checkbox-CvBokmro.js";import{R as x}from"./RadioPanel-8tlIRt5x.js";import{H as C}from"./Help-HOKSfZ0M.js";import{R as G}from"./RadioButton-DI7qYBCS.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-D1jOVHya.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-MbZAct2H.js";import"./SlotComponent-DEeJfNhJ.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BDE1JcEp.js";import"./usePreviousValue-qZER2-6G.js";import"./Loader-HF3jeNr7.js";import"./useDelayedRender-CrPYfrTJ.js";import"./useId-DfeJP6LD.js";import"./Label-C6v16gio.js";import"./SupportLabel-CM8uOzQn.js";import"./SuccessIcon-CuTvga49.js";import"./Icon-DmulGy0i.js";import"./WarningIcon-BL5xk8cz.js";import"./Text-CrFOVE05.js";import"./BaseRadioButton.stories-lmDwZG-c.js";import"./BaseRadioButton-txUuc7Ia.js";import"./Title-bfa8rPgS.js";import"./Card-BpO5tp56.js";import"./Tag-DvAKLgH5.js";import"./ExpandablePanel-P6EsfoLW.js";import"./useAnimatedHeightBetween-DQQbAFrX.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CHh1J-Wi.js";import"./Expander-BVMQdawe.js";import"./ChevronDownIcon-EJfwq4AQ.js";import"./ChevronUpIcon-Dzo4FwgN.js";import"./ListItem-D5BZQ5BD.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
