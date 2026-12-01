import{r as p,j as i}from"./iframe-xaFOa6c4.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-Chq7QRV5.js";import{CheckboxStory as c}from"./Checkbox.stories-CTBB86p9.js";import d from"./Help.stories-D_zEQ1mS.js";import k from"./RadioButton.stories-C0jMR-qA.js";import{RadioPanel as u}from"./RadioPanel.stories-CaI2F8I9.js";import{F as g}from"./FieldGroup-5LVMcXvh.js";import{C as h}from"./Checkbox-DBr7S8xt.js";import{R as b}from"./RadioPanel-oiMUAdY5.js";import{H as x}from"./Help-BaBJdaaf.js";import{R as C}from"./RadioButton-CZfiOnWF.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-BBumsTq2.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-Cz0MlTt6.js";import"./SlotComponent-DZEvhSwS.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-llJTXJBi.js";import"./usePreviousValue-CXggYHam.js";import"./Loader-vBnz16tA.js";import"./useDelayedRender-y9r7AeOk.js";import"./BaseRadioButton.stories-B0aJKeKh.js";import"./BaseRadioButton-DMVrc12v.js";import"./useId-Dpc3HhmF.js";import"./Title-i_x01vJ8.js";import"./Card-CNL5g6yP.js";import"./Text-p9Mpnlrv.js";import"./Tag-flESk08h.js";import"./ExpandablePanel-t-J8ukbS.js";import"./useAnimatedHeightBetween-DPHmb3Z5.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-BCmuOsPq.js";import"./Expander-TvOdLrIX.js";import"./ChevronDownIcon-BdG8VEkf.js";import"./Icon-isztthpI.js";import"./ChevronUpIcon-MhH_HhX3.js";import"./ListItem-BYWcnlWY.js";import"./Label-DjtcXzDm.js";import"./SupportLabel-iIKP2nfe.js";import"./SuccessIcon-CZnAQlxs.js";import"./WarningIcon-DyGBLnK3.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
