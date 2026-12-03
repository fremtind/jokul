import{j as t}from"./iframe-DJ0OvmZd.js";import{S as l}from"./Select-57yFRy5m.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./InputGroup-ClQ8IQWw.js";import"./useId-D59b613E.js";import"./types-IsTkoTmK.js";import"./Label-BcTWsTQs.js";import"./SupportLabel-BUtyjLYi.js";import"./SuccessIcon-C5_VnAoy.js";import"./Icon-qLRdjkzi.js";import"./WarningIcon-DwFu97YR.js";import"./Text-Dn9qY6am.js";import"./ArrowDownIcon-Blkqho42.js";const o=[{value:"Apple",label:"Apple"},{value:"Samsung",label:"Samsung"},{value:"Google",label:"Google"},{value:"OnePlus",label:"OnePlus"},{value:"Nokia",label:"Nokia"},{value:"Annet",label:"Annet"}],x={title:"Beta/Select",component:l,parameters:{layout:"centered"},args:{name:"Select",label:"Hvilket merke er telefonen?",description:"Du kan kun velge ett merke",placeholder:"Velg",required:!1,disabled:!1,children:o.map(r=>t.jsx("option",{value:r.value,children:r.label},r.value))},tags:["autodocs","forms"]},e={name:"Select"},a={name:"Invalid Select",args:{required:!0},tags:["dev"]},y=["SelectStory","InvalidStory"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Select"
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "Invalid Select",
  args: {
    required: true
  },
  tags: ["dev"]
}`,...a.parameters?.docs?.source}}};export{a as InvalidStory,e as SelectStory,y as __namedExportsOrder,x as default};
