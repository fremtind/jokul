import{j as r}from"./iframe-BqQskaEK.js";import{u}from"./index.esm-CXXNzb3N.js";import{T as n}from"./TextInput-VHaa8Hbm.js";/* empty css               */import{F as c}from"./FieldGroup-1DRLnr87.js";import{F as g}from"./Flex-Duez_N2d.js";import{r as x}from"./registerWithMask-D7cNL3Nf.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./InputGroup-CpA-HWO-.js";import"./useId-DNrYPRqn.js";import"./types-BlFGa32c.js";import"./Label-B3Zy5ISl.js";import"./SupportLabel-CRX_QeA8.js";import"./SuccessIcon-iG-ilsgR.js";import"./Icon-BJNSd3c0.js";import"./WarningIcon-CRc7jtvh.js";import"./Text-BNHd9N09.js";import"./BaseTextInput-Bzc9xL8g.js";import"./IconButton-CGgQk989.js";import"./SlotComponent-fQVh_xoS.js";import"./mergeRefs-_7lZvp9j.js";import"./formatDate-Dke5WO_s.js";import"./unicode-DWvs0Pen.js";import"./formatOrganisasjonsnummer-DW0DyDi9.js";import"./formatNumber-Davy0grG.js";const K={title:"Komponenter/TextInput/TextInput",component:n,argTypes:{type:{control:"text"},maxLength:{type:"number"},unit:{type:"string"}},args:{label:"E-post",align:"left",inline:!1,placeholder:"ola.nordmann@eksempel.no",maxLength:80,unit:"",disabled:!1,readOnly:!1,defaultValue:"",description:"",helpLabel:"",errorLabel:""},tags:["autodocs","forms"]},t={},o={args:{disabled:!0,defaultValue:"ola.nordmann@eksempel.no",helpLabel:"Label og hjelpetekst beholder full kontrast."}},s={name:"Read only",args:{readOnly:!0,defaultValue:"ola.nordmann@eksempel.no",helpLabel:"Verdien kan leses og kopieres, men ikke endres."}},l={name:"Ugyldig e-post",args:{label:"E-post",defaultValue:"ola.nordmann",errorLabel:"Skriv inn en gyldig e-postadresse."}},m={name:"Unit + Align",args:{label:"Boareal",align:"right",inputMode:"numeric",maxLength:6,placeholder:"120",unit:"kvm"}},b=e=>{const p=u({defaultValues:{amount:"1 200"}}),{registerWithNumber:i}=x(p);return r.jsx(n,{...e,...i("amount"),label:"Beløp",maxLength:10,placeholder:"0",unit:"kr"})},d={name:"Tallmaskering",parameters:{docs:{description:{story:"Eksempel på TextInput brukt sammen med registerWithMasks().registerWithNumber for formattering av tall."}}},args:{placeholder:"0"},render:e=>r.jsx(b,{...e})},a={args:{labelProps:{srOnly:!1}},render:e=>r.jsx(c,{legend:"Når er du født?",labelProps:{variant:"medium"},children:r.jsxs(g,{gap:"xs",children:[r.jsx(n,{...e,maxLength:2,label:"Dag",placeholder:"dd",autoComplete:"bday-day",inputMode:"numeric","aria-label":"Fødselsdato dag"}),r.jsx(n,{...e,maxLength:2,label:"Måned",placeholder:"mm",autoComplete:"bday-month",inputMode:"numeric","aria-label":"Fødselsdato måned"}),r.jsx(n,{...e,maxLength:3,label:"År",placeholder:"åååå",autoComplete:"bday-year",inputMode:"numeric","aria-label":"Fødselsdato år"})]})})},$=["TextInput","Disabled","ReadOnly","UgyldigEpost","UnitAlign","Tallmaskering","Datovelger"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: "ola.nordmann@eksempel.no",
    helpLabel: "Label og hjelpetekst beholder full kontrast."
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Read only",
  args: {
    readOnly: true,
    defaultValue: "ola.nordmann@eksempel.no",
    helpLabel: "Verdien kan leses og kopieres, men ikke endres."
  }
}`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Ugyldig e-post",
  args: {
    label: "E-post",
    defaultValue: "ola.nordmann",
    errorLabel: "Skriv inn en gyldig e-postadresse."
  }
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Unit + Align",
  args: {
    label: "Boareal",
    align: "right",
    inputMode: "numeric",
    maxLength: 6,
    placeholder: "120",
    unit: "kvm"
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Tallmaskering",
  parameters: {
    docs: {
      description: {
        story: "Eksempel på TextInput brukt sammen med registerWithMasks().registerWithNumber for formattering av tall."
      }
    }
  },
  args: {
    placeholder: "0"
  },
  render: args => <NumberMaskExample {...args} />
}`,...d.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    labelProps: {
      srOnly: false
    }
  },
  render: args => {
    return <FieldGroup legend="Når er du født?" labelProps={{
      variant: "medium"
    }}>
                <Flex gap="xs">
                    <TextInputComponent {...args} maxLength={2} label="Dag" placeholder="dd" autoComplete="bday-day" inputMode="numeric" aria-label={"Fødselsdato dag"} />
                    <TextInputComponent {...args} maxLength={2} label="Måned" placeholder="mm" autoComplete="bday-month" inputMode="numeric" aria-label={"Fødselsdato måned"} />
                    <TextInputComponent {...args} maxLength={3} label="År" placeholder="åååå" autoComplete="bday-year" inputMode="numeric" aria-label={"Fødselsdato år"} />
                </Flex>
            </FieldGroup>;
  }
}`,...a.parameters?.docs?.source},description:{story:`Når du spør om datoer brukerne har et veldig aktivt forhold til,
som for eksempel sin egen fødselsdato kan det være til hjelp å dele opp tekstfeltet
i dato, måned, år.`,...a.parameters?.docs?.description}}};export{a as Datovelger,o as Disabled,s as ReadOnly,d as Tallmaskering,t as TextInput,l as UgyldigEpost,m as UnitAlign,$ as __namedExportsOrder,K as default};
