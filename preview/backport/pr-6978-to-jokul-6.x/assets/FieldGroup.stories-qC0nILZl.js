import{r as p,j as i}from"./iframe-EnJEmvbc.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-DdPMiDR1.js";import{CheckboxStory as c}from"./Checkbox.stories-CzGsXXgv.js";import d from"./Help.stories-CysgF0d_.js";import k from"./RadioButton.stories-Bys6JWnS.js";import{RadioPanel as u}from"./RadioPanel.stories-Du0Rz7uY.js";import{F as g}from"./FieldGroup-HMvtDr5D.js";import{C as h}from"./Checkbox-BzW_NerM.js";import{R as b}from"./RadioPanel-DH_b830Q.js";import{H as x}from"./Help-ChxEsCrq.js";import{R as C}from"./RadioButton-BfiwYrdW.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-B8pNkWgl.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-C_uJ-6Ky.js";import"./SlotComponent-DpDe4L9c.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-BFaQY-JA.js";import"./usePreviousValue-C26WKbyw.js";import"./Loader-CU9ayPZ3.js";import"./useDelayedRender-s51DInPC.js";import"./useId-BXxlk0Ft.js";import"./Label-CkXma_6_.js";import"./SupportLabel-CN0ze_M4.js";import"./SuccessIcon-VXh3Zyki.js";import"./Icon-BSdK3cqJ.js";import"./WarningIcon-CSp_zOud.js";import"./Text-BVTRJBwp.js";import"./BaseRadioButton.stories-5gjI2-vh.js";import"./BaseRadioButton-gOneRSVw.js";import"./Title-DzgXSWTx.js";import"./Card-CLMr27V2.js";import"./Tag-DA00ol31.js";import"./ExpandablePanel-DwlNM3JK.js";import"./useAnimatedHeightBetween-CiBP-zmR.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-Ce6716Vv.js";import"./Expander-Dib8SUyo.js";import"./ChevronDownIcon-mvx7d3OD.js";import"./ChevronUpIcon-xmrGk_u_.js";import"./ListItem-W7U9hM41.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
