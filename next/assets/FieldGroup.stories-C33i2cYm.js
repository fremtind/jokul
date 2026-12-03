import{r as p,j as s}from"./iframe-EXQA4lRJ.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{C as l,a as d}from"./CheckboxPanel.stories-CAYoFgkL.js";import{CheckboxStory as c}from"./Checkbox.stories-CA53aTwF.js";import k from"./Help.stories-iDtJ_4G5.js";import u from"./RadioButton.stories-1J485Obr.js";import{RadioPanel as g}from"./RadioPanel.stories-ChnpW0Om.js";import{F as h}from"./FieldGroup-CP2loQoz.js";import{C as b}from"./Checkbox-CMO56EiY.js";import{R as x}from"./RadioPanel-D6H2O-y7.js";import{H as C}from"./Help-DG005cjc.js";import{R as G}from"./RadioButton-Dbp4GcHk.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-Dfgkp-Pq.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-DS4yXfHC.js";import"./SlotComponent-C_y9SF51.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BwXCFLut.js";import"./usePreviousValue-BtpXKNDA.js";import"./Loader-C7LCy3jo.js";import"./useDelayedRender-DYQ9uOjU.js";import"./useId-BnIz-rwE.js";import"./Label-DrQVZjjf.js";import"./SupportLabel-BJng9pEY.js";import"./SuccessIcon-DqHYKnk9.js";import"./Icon-CS3wLAep.js";import"./WarningIcon-DQuTawfr.js";import"./Text-DmheSYAA.js";import"./BaseRadioButton.stories-C-yk7YxE.js";import"./BaseRadioButton-BikwRlH4.js";import"./Title-B_dQTEdw.js";import"./Card-BnNuD1IW.js";import"./Tag-V4wxT7kv.js";import"./ExpandablePanel-mYHWzZdj.js";import"./useAnimatedHeightBetween-CUamddcE.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DOcGYy4D.js";import"./Expander-2Jc576CT.js";import"./ChevronDownIcon-DeuTa2a1.js";import"./ChevronUpIcon-SDqAcn12.js";import"./ListItem-DqoQgeBz.js";const le={title:"Komponenter/Field Group",component:h,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:i.map(e=>p.createElement(G,{...u.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(b,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(l,{...d.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:i.map(e=>p.createElement(x,{...g.args,key:e,value:e,name:"kontaktmetode",label:e}))}},n={name:"Legend som sideoverskrift",args:{legend:"Hvordan vil du bli kontaktet?",labelProps:{pageHeading:!0}}},m={name:"Field Group med tooltip",args:{tooltip:s.jsx(C,{...k.args})}},de=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","LegendSomSideoverskrift","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
