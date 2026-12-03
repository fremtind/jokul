import{r as p,j as i}from"./iframe-rsWCwZs8.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-Co7INBhl.js";import{CheckboxStory as c}from"./Checkbox.stories-DLmY6hKK.js";import d from"./Help.stories-fbPE4w4_.js";import k from"./RadioButton.stories-BnhIPpzv.js";import{RadioPanel as u}from"./RadioPanel.stories-Bwe8pXri.js";import{F as g}from"./FieldGroup-C7ZhbCYg.js";import{C as h}from"./Checkbox-CWIs6xjp.js";import{R as b}from"./RadioPanel-vty7Dn5t.js";import{H as x}from"./Help-Bk2DAESy.js";import{R as C}from"./RadioButton-BPkFZMtb.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-COLWpKm_.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-IIyH0At_.js";import"./SlotComponent-Bie_3qZ0.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BfPNNabQ.js";import"./usePreviousValue-DkW4WHpL.js";import"./Loader-hDDrxBFh.js";import"./useDelayedRender-qVqiDCn-.js";import"./useId-oKVnf6gt.js";import"./Label-DvXsrP3o.js";import"./SupportLabel-DW02bMns.js";import"./SuccessIcon-9KYMc461.js";import"./Icon-BjN_hZHj.js";import"./WarningIcon-Cbl3jNen.js";import"./Text-Sgr_IcSP.js";import"./BaseRadioButton.stories-CvA-igfb.js";import"./BaseRadioButton-IIP3MJpG.js";import"./Title-brOJcghs.js";import"./Card-i8lo-Sv0.js";import"./Tag-DESYD97a.js";import"./ExpandablePanel-BC-yNdc3.js";import"./useAnimatedHeightBetween-B_9tLs_A.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-Z9JFd6pg.js";import"./Expander-yVLhDCT_.js";import"./ChevronDownIcon-CKA_oXW9.js";import"./ChevronUpIcon-C1CeyZHP.js";import"./ListItem-Bt5qjWXV.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
