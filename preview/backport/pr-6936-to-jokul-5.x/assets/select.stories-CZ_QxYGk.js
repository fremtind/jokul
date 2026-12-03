import{j as t}from"./iframe-CPMIsZN7.js";import{S as l}from"./Select-CepbmuJ5.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./InputGroup-C_dbu6eW.js";import"./useId-CQUBxNX4.js";import"./types-IsTkoTmK.js";import"./Label-CFHCtrXU.js";import"./SupportLabel-tJ9NdExb.js";import"./SuccessIcon-C5uFTfJj.js";import"./Icon-9F-Qb-v8.js";import"./WarningIcon-DRTO1qnF.js";import"./Text-D9S0U6TZ.js";import"./ArrowDownIcon-D7cmluYN.js";const o=[{value:"Apple",label:"Apple"},{value:"Samsung",label:"Samsung"},{value:"Google",label:"Google"},{value:"OnePlus",label:"OnePlus"},{value:"Nokia",label:"Nokia"},{value:"Annet",label:"Annet"}],x={title:"Beta/Select",component:l,parameters:{layout:"centered"},args:{name:"Select",label:"Hvilket merke er telefonen?",description:"Du kan kun velge ett merke",placeholder:"Velg",required:!1,disabled:!1,children:o.map(r=>t.jsx("option",{value:r.value,children:r.label},r.value))},tags:["autodocs","forms"]},e={name:"Select"},a={name:"Invalid Select",args:{required:!0},tags:["dev"]},y=["SelectStory","InvalidStory"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Select"
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "Invalid Select",
  args: {
    required: true
  },
  tags: ["dev"]
}`,...a.parameters?.docs?.source}}};export{a as InvalidStory,e as SelectStory,y as __namedExportsOrder,x as default};
