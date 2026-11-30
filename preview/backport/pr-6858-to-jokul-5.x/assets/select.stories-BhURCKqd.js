import{j as t}from"./iframe-D2XXp7pJ.js";import{S as l}from"./Select-6Ms6L62w.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./InputGroup-SU7Yp64h.js";import"./useId-Dl0FmmoJ.js";import"./types-IsTkoTmK.js";import"./Label-C3_QMBLW.js";import"./SupportLabel-ePWssF4F.js";import"./SuccessIcon-BZ9hyxjx.js";import"./Icon-CpI9VHtJ.js";import"./WarningIcon-CMfCkJpM.js";import"./Text-Qa13BHnO.js";import"./ArrowDownIcon-CmjwPWav.js";const o=[{value:"Apple",label:"Apple"},{value:"Samsung",label:"Samsung"},{value:"Google",label:"Google"},{value:"OnePlus",label:"OnePlus"},{value:"Nokia",label:"Nokia"},{value:"Annet",label:"Annet"}],x={title:"Beta/Select",component:l,parameters:{layout:"centered"},args:{name:"Select",label:"Hvilket merke er telefonen?",description:"Du kan kun velge ett merke",placeholder:"Velg",required:!1,disabled:!1,children:o.map(r=>t.jsx("option",{value:r.value,children:r.label},r.value))},tags:["autodocs","forms"]},e={name:"Select"},a={name:"Invalid Select",args:{required:!0},tags:["dev"]},y=["SelectStory","InvalidStory"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Select"
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "Invalid Select",
  args: {
    required: true
  },
  tags: ["dev"]
}`,...a.parameters?.docs?.source}}};export{a as InvalidStory,e as SelectStory,y as __namedExportsOrder,x as default};
