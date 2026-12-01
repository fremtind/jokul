import{r as p,j as i}from"./iframe-DPQJ2eva.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-BEzO11HZ.js";import{CheckboxStory as c}from"./Checkbox.stories-6nlyT-my.js";import d from"./Help.stories-CRvJrg-P.js";import k from"./RadioButton.stories-CE1g9904.js";import{RadioPanel as u}from"./RadioPanel.stories-DhHhJ92x.js";import{F as g}from"./FieldGroup-CSsMgZ2f.js";import{C as h}from"./Checkbox-g1GrwqmT.js";import{R as b}from"./RadioPanel-CJrnwTX3.js";import{H as x}from"./Help-_Uo4IwVN.js";import{R as C}from"./RadioButton-C7i9ksrj.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-EfctAB-c.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-CGTgyrKR.js";import"./SlotComponent-6DzTnzlF.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-CQ0kxAPe.js";import"./usePreviousValue-Dhbgt1BO.js";import"./Loader-CMODA95k.js";import"./useDelayedRender-7845naLr.js";import"./useId-Drs94Fec.js";import"./Label-CkhE3UEQ.js";import"./SupportLabel-C5CtQF1A.js";import"./SuccessIcon-Bi0y093k.js";import"./Icon-CSuESfoB.js";import"./WarningIcon-BN_4hMrE.js";import"./BaseRadioButton.stories-BohaI2K1.js";import"./BaseRadioButton-CcKLQslj.js";import"./Title-CZmtB-M4.js";import"./Card-X2_b_zWv.js";import"./Text-Cs1agaOX.js";import"./Tag-DbERAj4I.js";import"./ExpandablePanel-DPtP8vZ6.js";import"./useAnimatedHeightBetween-pAw9ObuW.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-DZsNVR_Q.js";import"./Expander-BZvpREck.js";import"./ChevronUpIcon-DiCcmFQ8.js";import"./ListItem-BItkBOn7.js";const ie={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},se=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
