import{j as n,r as g}from"./iframe-MKqwylDO.js";import{F as f}from"./File-D2kb6ivx.js";import{M as v,D as F,F as d,c,r as b}from"./_index-DYarxd84.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./types-BlFGa32c.js";import"./Flex-BAeqMqjQ.js";import"./SlotComponent-C3t8tht4.js";import"./mergeRefs-_7lZvp9j.js";import"./Text-Cby7GV-2.js";import"./Link-D48tlca0.js";import"./formatNumber-Davy0grG.js";import"./unicode-DWvs0Pen.js";import"./Button-BVOFr9ee.js";import"./usePreviousValue-DuiUSptV.js";import"./Loader-CNyd7HKj.js";import"./useDelayedRender-N9fXCzYk.js";import"./TrashCanIcon-BW-64fI_.js";import"./Icon-D8nyzt4W.js";import"./SupportLabel-B99ogqOE.js";import"./SuccessIcon-D8i_jeY4.js";import"./WarningIcon-CiR0WTv6.js";import"./FieldGroup-BzDUsKEQ.js";import"./useId-DLEVgzHn.js";import"./Label-DCaxpTwP.js";import"./cow-CdXr5BwN.js";const G={title:"Komponenter/File Input",component:d,subcomponents:{File:f,Dropzone:F,MaxSize:v},args:{variant:"flexible",fileVariant:"list",value:[],onChange:console.info,legend:"Legg til fil",labelProps:{variant:"medium"},accept:"image/*,.pdf",maxSizeBytes:8e6},argTypes:{variant:{control:{type:"inline-radio"}},fileVariant:{control:{type:"inline-radio"}}},render:r=>{const[s,l]=g.useState(r.value);return n.jsx(d,{...r,id:"file-input-example",className:"jkl-spacing-16-24--bottom",value:s,onChange:(p,o)=>l(m=>[...m,...o]),children:b(s,p=>l(o=>o.filter((m,u)=>u!==p)))})}},a={name:"File Input"},t={name:"Liten",args:{variant:"small"}},i={name:"Med valgte filer",args:{value:c(["bilde-1.png","bilde-2.png","bok.pdf"])}},e={name:"Filer vist som kort",args:{fileVariant:"card",value:c(["bilde-1.png","bilde-2.png","bilde-3.png","bilde-4.png","dokument-1.pdf","dokument-2.pdf"])},parameters:{layout:"fullscreen"},decorators:[r=>n.jsx("div",{style:{padding:"2rem"},children:n.jsx(r,{})})]},H=["FileInputStory","Small","MedValgteFiler","FilerSomKort"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
