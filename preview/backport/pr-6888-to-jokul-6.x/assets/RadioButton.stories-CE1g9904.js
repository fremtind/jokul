import{j as n,r as m}from"./iframe-DPQJ2eva.js";import{c as i}from"./contactChoices-BqDGeJnV.js";import{R as e}from"./RadioButton-C7i9ksrj.js";import s from"./BaseRadioButton.stories-BohaI2K1.js";import{F as p}from"./FieldGroup-CSsMgZ2f.js";import"./preload-helper-PPVm8Dsz.js";import"./useId-Drs94Fec.js";import"./SupportLabel-C5CtQF1A.js";import"./clsx-B-dksMZM.js";import"./SuccessIcon-Bi0y093k.js";import"./Icon-CSuESfoB.js";import"./types-BlFGa32c.js";import"./WarningIcon-BN_4hMrE.js";import"./BaseRadioButton-CcKLQslj.js";import"./Label-CkhE3UEQ.js";const E={title:"Komponenter/Radio Button",component:e,args:{...s.args,children:"Radio button",value:"radio-button"}},o={name:"Radio Button"},t={render:a=>n.jsx(p,{legend:"Kontaktmetoder",children:i.map(r=>m.createElement(e,{...o.args,...a,key:r,value:r,name:"kontaktmetode"},r))})},F=["RadioButtonStory","RadioButtonGroup"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Radio Button"
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldGroup legend={"Kontaktmetoder"}>
            {contactChoices.map(value => <RadioButton {...RadioButtonStory.args} {...args} key={value} value={value} name="kontaktmetode">
                    {value}
                </RadioButton>)}
        </FieldGroup>
}`,...t.parameters?.docs?.source}}};export{t as RadioButtonGroup,o as RadioButtonStory,F as __namedExportsOrder,E as default};
