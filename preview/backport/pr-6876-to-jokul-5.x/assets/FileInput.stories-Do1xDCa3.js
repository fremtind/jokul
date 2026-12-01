import{j as n,r as g}from"./iframe-B3bU689S.js";import{F as f}from"./File-CkRrBM9e.js";import{M as v,D as F,F as d,c,r as b}from"./_index-pel4wDq3.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./types-IsTkoTmK.js";import"./Flex-ChOuG4F3.js";import"./SlotComponent-DvJVCSOe.js";import"./mergeRefs-_7lZvp9j.js";import"./Text-DUBr3fLX.js";import"./Link-BTT34M33.js";import"./formatNumber-Davy0grG.js";import"./unicode-DWvs0Pen.js";import"./Button-CTUNZCEA.js";import"./usePreviousValue-B3TwS6bL.js";import"./Loader-h09Dj8L4.js";import"./useDelayedRender-B0JI6aqq.js";import"./TrashCanIcon-BjoQwyjM.js";import"./Icon-DLS6ytpr.js";import"./SupportLabel-BG53QHz2.js";import"./SuccessIcon-wDq7CJyg.js";import"./WarningIcon-CU9x1cqK.js";import"./FieldGroup-IwfzPXB3.js";import"./useId-CHlo3_9V.js";import"./Label-ZhMFzE6P.js";import"./cow-CdXr5BwN.js";const G={title:"Komponenter/File Input",component:d,subcomponents:{File:f,Dropzone:F,MaxSize:v},args:{variant:"flexible",fileVariant:"list",value:[],onChange:console.info,legend:"Legg til fil",labelProps:{variant:"medium"},accept:"image/*,.pdf",maxSizeBytes:8e6},argTypes:{variant:{control:{type:"inline-radio"}},fileVariant:{control:{type:"inline-radio"}}},render:r=>{const[s,l]=g.useState(r.value);return n.jsx(d,{...r,id:"file-input-example",className:"jkl-spacing-16-24--bottom",value:s,onChange:(p,o)=>l(m=>[...m,...o]),children:b(s,p=>l(o=>o.filter((m,u)=>u!==p)))})}},a={name:"File Input"},t={name:"Liten",args:{variant:"small"}},i={name:"Med valgte filer",args:{value:c(["bilde-1.png","bilde-2.png","bok.pdf"])}},e={name:"Filer vist som kort",args:{fileVariant:"card",value:c(["bilde-1.png","bilde-2.png","bilde-3.png","bilde-4.png","dokument-1.pdf","dokument-2.pdf"])},parameters:{layout:"fullscreen"},decorators:[r=>n.jsx("div",{style:{padding:"2rem"},children:n.jsx(r,{})})]},H=["FileInputStory","Small","MedValgteFiler","FilerSomKort"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "File Input"
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "Liten",
  args: {
    variant: "small"
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Med valgte filer",
  args: {
    value: createUploadedFiles(["bilde-1.png", "bilde-2.png", "bok.pdf"])
  }
}`,...i.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Filer vist som kort",
  args: {
    fileVariant: "card",
    value: createUploadedFiles(["bilde-1.png", "bilde-2.png", "bilde-3.png", "bilde-4.png", "dokument-1.pdf", "dokument-2.pdf"])
  },
  parameters: {
    layout: "fullscreen"
  },
  decorators: [Story => <div style={{
    padding: "2rem"
  }}>
                <Story />
            </div>]
}`,...e.parameters?.docs?.source},description:{story:'Med `fileVariant="card"` vises filene alltid som et rutenett, side om side.',...e.parameters?.docs?.description}}};export{a as FileInputStory,e as FilerSomKort,i as MedValgteFiler,t as Small,H as __namedExportsOrder,G as default};
