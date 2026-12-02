import{j as t}from"./iframe-bQWaiKER.js";import{S as l}from"./Select-pjYhlQhm.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./InputGroup-CcPYPaNo.js";import"./useId-Dyy7UEG0.js";import"./types-IsTkoTmK.js";import"./Label-D1lAg_WA.js";import"./SupportLabel-CLZaXyis.js";import"./SuccessIcon-D_fiCINX.js";import"./Icon-CA6wiK45.js";import"./WarningIcon-60RpzjPX.js";import"./Text-Dp7i8zT7.js";import"./ArrowDownIcon-Bj2OJTmc.js";const o=[{value:"Apple",label:"Apple"},{value:"Samsung",label:"Samsung"},{value:"Google",label:"Google"},{value:"OnePlus",label:"OnePlus"},{value:"Nokia",label:"Nokia"},{value:"Annet",label:"Annet"}],x={title:"Beta/Select",component:l,parameters:{layout:"centered"},args:{name:"Select",label:"Hvilket merke er telefonen?",description:"Du kan kun velge ett merke",placeholder:"Velg",required:!1,disabled:!1,children:o.map(r=>t.jsx("option",{value:r.value,children:r.label},r.value))},tags:["autodocs","forms"]},e={name:"Select"},a={name:"Invalid Select",args:{required:!0},tags:["dev"]},y=["SelectStory","InvalidStory"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Select"
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "Invalid Select",
  args: {
    required: true
  },
  tags: ["dev"]
}`,...a.parameters?.docs?.source}}};export{a as InvalidStory,e as SelectStory,y as __namedExportsOrder,x as default};
