import{r as p,j as i}from"./iframe-Br9VRfK_.js";import{c as n}from"./contactChoices-BqDGeJnV.js";import{C as s,a as l}from"./CheckboxPanel.stories-CLFSE0sh.js";import{CheckboxStory as c}from"./Checkbox.stories-DjpyUcS8.js";import d from"./Help.stories-DBNIHCok.js";import k from"./RadioButton.stories-DbVqY1ay.js";import{RadioPanel as u}from"./RadioPanel.stories-Be62G3CK.js";import{F as g}from"./FieldGroup-L1wYcFAs.js";import{C as h}from"./Checkbox-Bdw3ID7T.js";import{R as b}from"./RadioPanel-DGS-TBcx.js";import{H as x}from"./Help-BvIF87xt.js";import{R as C}from"./RadioButton-BHFlWDR7.js";import"./preload-helper-PPVm8Dsz.js";import"./InputPanel-CmNYG6RT.js";import"./clsx-B-dksMZM.js";import"./types-BeH_R2e_.js";import"./Flex-2Wu759oC.js";import"./SlotComponent-DFd_S7j-.js";import"./mergeRefs-_7lZvp9j.js";import"./Button-DJqbRbPI.js";import"./usePreviousValue-91Vms11e.js";import"./Loader-BEq-SXS-.js";import"./useDelayedRender-ylHpdiMW.js";import"./useId-K1BWphj2.js";import"./Label-BxRGZhpK.js";import"./SupportLabel-q_m8g3wq.js";import"./SuccessIcon-MXOpVGKf.js";import"./Icon-BUQUL4XL.js";import"./WarningIcon-BGn0jv2T.js";import"./Text-BAXRYm_b.js";import"./BaseRadioButton.stories-CR--xRWU.js";import"./BaseRadioButton-BbBC8Fed.js";import"./Title-Dtjgn2eI.js";import"./Card-cyu7IBwY.js";import"./Tag-usT5CZJu.js";import"./ExpandablePanel-DCDmu6hq.js";import"./useAnimatedHeightBetween-UdkbQGxc.js";import"./tokens-HKQN8Vn-.js";import"./useBrowserPreferences-CKZXiGpY.js";import"./Expander-D26NC0WG.js";import"./ChevronDownIcon-7if0u50N.js";import"./ChevronUpIcon-COBNXDf_.js";import"./ListItem-CKojmqwR.js";const se={title:"Komponenter/Field Group",component:g,args:{legend:"Velg kontaktmetode",description:"Vi kontakter deg bare ved nødtilfeller",errorLabel:"",name:"Kontaktmetode(r)",labelProps:{srOnly:!1},children:n.map(e=>p.createElement(C,{...k.args,key:e,value:e,name:"Kontaktmetode(r)"},e))}},o={name:"Radio gruppe"},r={name:"Checkbox gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(h,{...c.args,key:e,value:e,name:"kontaktmetode"},e))}},a={name:"Checkbox panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(s,{...l.args,key:e,value:e,name:"kontaktmetode",label:e},e))}},t={name:"Radio panel gruppe",args:{legend:"Velg kontaktmetoder",children:n.map(e=>p.createElement(b,{...u.args,key:e,value:e,name:"kontaktmetode",label:e}))}},m={name:"Field Group med tooltip",args:{tooltip:i.jsx(x,{...d.args})}},le=["RadioGroup","FieldGroupCheckboxGroup","FieldGroupCheckboxPanelGroup","FieldGroupRadioPanelGroup","GroupWithTooltip"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
