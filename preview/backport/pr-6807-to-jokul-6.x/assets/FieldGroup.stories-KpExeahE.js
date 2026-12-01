import{r as p,j as i}from"./iframe-B883Y2Ge.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-D7i84LYW.js";import{CheckboxStory as c}from"./Checkbox.stories-CIWvz_En.js";import d from"./Help.stories-Bo7euWFq.js";import k from"./RadioButton.stories-DnfVrsdm.js";import{RadioPanel as u}from"./RadioPanel.stories-Ds-yIB3L.js";import{F as g}from"./FieldGroup-hllZ_8uz.js";import{C as h}from"./Checkbox-CTccOWRS.js";import{R as b}from"./RadioPanel-D5m9z0ZB.js";import{H as x}from"./Help-BYy5WJIR.js";import{R as C}from"./RadioButton-CStJ17ny.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-G5kUuzbn.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-CyE4-tjd.js";import"./SlotComponent-DRiutl3M.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-P0MG5BOv.js";import"./usePreviousValue-CdrqBLG5.js";import"./Loader-C1ppAwWr.js";import"./useDelayedRender-CXe2PLBB.js";import"./useId-DD5mp3jP.js";import"./Label-CGkYHWNx.js";import"./SupportLabel-BE13lTJl.js";import"./SuccessIcon-rakGbTgD.js";import"./Icon-CbU2IfvR.js";import"./WarningIcon-DtEwX46x.js";import"./BaseRadioButton.stories-BxoLJ4kf.js";import"./BaseRadioButton-BRSWqEDw.js";import"./Title-Dz0O3c_f.js";import"./Card-BTPcZ5zd.js";import"./Text-DMj1S7Fg.js";import"./Tag-Cs0RPlwO.js";import"./ExpandablePanel-DZEuQLXM.js";import"./useAnimatedHeightBetween-9lmLnTUJ.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-D_goUh6U.js";import"./Expander-kYlthpei.js";import"./ChevronUpIcon-Dk8kdNas.js";import"./ListItem-C7A1j01u.js";const ie={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},se=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};export{r as FieldGroupCheckboxGroup,a as FieldGroupCheckboxPanelGroup,t as FieldGroupRadioPanelGroup,m as GroupWithTooltip,o as RadioGroup,se as __namedExportsOrder,ie as default};
