import{r as p,j as i}from"./iframe-Dl4johpg.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-Bxihi1Ya.js";import{CheckboxStory as c}from"./Checkbox.stories-DZq--YnP.js";import d from"./Help.stories-CXC5hPzS.js";import k from"./RadioButton.stories-mcJ59YCr.js";import{RadioPanel as u}from"./RadioPanel.stories-7Zc3KDSl.js";import{F as g}from"./FieldGroup-CM2SPAdV.js";import{C as h}from"./Checkbox-BpB4Mv1L.js";import{R as b}from"./RadioPanel-COJcU0G0.js";import{H as x}from"./Help-CAbzdB83.js";import{R as C}from"./RadioButton-aydS38zL.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-Bn_8BIbf.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-BXOPaoxW.js";import"./SlotComponent-Bovvu7Ge.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DzFgdfj4.js";import"./usePreviousValue-CBsfa5cl.js";import"./Loader-xmPM_z8G.js";import"./useDelayedRender-CHARZqDM.js";import"./BaseRadioButton.stories-DwMgCy9w.js";import"./BaseRadioButton-BZbC-iP_.js";import"./useId-CkF9kMMu.js";import"./Title-Da6IaYjQ.js";import"./Card-OyEw8ZPv.js";import"./Text-BXbuZnnB.js";import"./Tag-Dm0NaTUY.js";import"./ExpandablePanel-BSWQo5NK.js";import"./useAnimatedHeightBetween-CzRdri57.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-oD8AnCzC.js";import"./Expander-C1vHeWkb.js";import"./ChevronDownIcon-DwXZqDYx.js";import"./Icon-BriSEavt.js";import"./ChevronUpIcon-DxyLLxNb.js";import"./ListItem-DW-bxPRb.js";import"./Label-B-c645eC.js";import"./SupportLabel-JUonedG-.js";import"./SuccessIcon-B8MGR_-S.js";import"./WarningIcon-QS-PKEnB.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Field Group med tooltip",
  args: {
    tooltip: <Help {...HelpStories.args} />
  }
}`,...m.parameters?.docs?.source}}};export{r as FieldGroupCheckboxGroup,a as FieldGroupCheckboxPanelGroup,t as FieldGroupRadioPanelGroup,m as GroupWithTooltip,o as RadioGroup,le as __namedExportsOrder,se as default};
