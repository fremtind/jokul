import{r as g,j as t}from"./iframe-BL5TVE5p.js";import{f as T,u as P,a as I,F as j,m as l,b as M}from"./File.stories-C3ho5JSj.js";import{c as S}from"./clsx-B-dksMZM.js";import{F as R}from"./FieldGroup-CFRaaIu2.js";import{C as z,g as A}from"./types-IsTkoTmK.js";import{F as _}from"./Flex-Dyzy4fOY.js";import{B as D}from"./Button-BVQMAwwu.js";import"./preload-helper-PPVm8Dsz.js";import"./cow-CdXr5BwN.js";import"./Text-CU2Hvb8m.js";import"./Link-C5-mChql.js";import"./formatNumber-Davy0grG.js";import"./unicode-DWvs0Pen.js";import"./TrashCanIcon-D_PbV6_1.js";import"./Icon-BbJ72jmX.js";import"./SupportLabel-hxdaTDct.js";import"./SuccessIcon-BVTD4tgH.js";import"./WarningIcon-B8G_AUpG.js";import"./useId-BAZVZqgY.js";import"./Label-BivVhrVg.js";import"./SlotComponent-DKUTlBWt.js";import"./mergeRefs-_7lZvp9j.js";import"./usePreviousValue-CcLIKP68.js";import"./Loader-CdlAMYiQ.js";import"./useDelayedRender-iB4Jg1pv.js";function B(s,o="",i){const r=o.split(",").map(n=>n.toLowerCase()).map(n=>n.replaceAll("*","")).map(n=>n.trim());let e=r.length===0;if(e=r.some(n=>s.type.toLowerCase().includes(n)||s.name.toLowerCase().endsWith(n)),!e)return{type:"WRONG_TYPE",message:`Filtypen ${s.name?.split(".")[1]||""} støttes ikke`};if(typeof i<"u"&&s.size>i)return{type:"TOO_LARGE",message:`Filen er ${T(s.size)}, men kan maksimalt være ${T(i)}`}}const h=g.forwardRef((s,o)=>{const{children:i,trackingProps:r,multiple:e,variant:n,...a}=s,[p,m]=g.useState(""),k=P();if(!k)return t.jsx("p",{children:"Dropzone must be placed inside a FileInputContextProvider."});const{maxSizeBytes:c,accept:u,onChange:w}=k;return t.jsx("div",{...a,ref:o,className:S("jkl-file-input__dropzone",p),"data-track-component-name":z.FileInput,"data-track-id":r?.id,"data-track-accept":u,"data-track-multiple":e,"data-track-variant":n,...A(r?.extra,a),onDragEnter:d=>{m("jkl-file-input__dropzone--enter"),d.preventDefault()},onDragOver:d=>{m("jkl-file-input__dropzone--enter"),d.preventDefault()},onDrop:d=>{d.preventDefault(),m(""),d.dataTransfer.files&&w(d,[...d.dataTransfer.files].map(f=>({file:f,state:void 0,validation:B(f,u,c),uploadProgress:0})))},onDragLeave:d=>{m(""),d.preventDefault()},children:i})});h.displayName="Dropzone";h.__docgenInfo={description:"",methods:[],displayName:"Dropzone",props:{children:{required:!0,tsType:{name:"union",raw:"ReactNode | ReactNode[]",elements:[{name:"ReactNode"},{name:"Array",elements:[{name:"ReactNode"}],raw:"ReactNode[]"}]},description:""},trackingProps:{required:!1,tsType:{name:"signature",type:"object",raw:`{
    /**
     * En unik identifikator for komponenten som skal spores. Mappes til \`data-track-id\`.
     */
    id?: string;
    /**
     * Ekstra sporingsfelt utover de faste feltene over, for team som trenger å
     * spore egne, prosjektspesifikke detaljer. Hver nøkkel rendres som et eget
     * \`data-track-<kebab-case-nøkkel>\`-attributt i DOM-en, se \`getExtraTrackingAttributes\`.
     */
    extra?: Record<string, string | number | boolean>;
}`,signature:{properties:[{key:"id",value:{name:"string",required:!1},description:"En unik identifikator for komponenten som skal spores. Mappes til `data-track-id`."},{key:"extra",value:{name:"Record",elements:[{name:"string"},{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Record<string, string | number | boolean>",required:!1},description:"Ekstra sporingsfelt utover de faste feltene over, for team som trenger å\nspore egne, prosjektspesifikke detaljer. Hver nøkkel rendres som et eget\n`data-track-<kebab-case-nøkkel>`-attributt i DOM-en, se `getExtraTrackingAttributes`."}]}},description:""},multiple:{required:!0,tsType:{name:"boolean"},description:""},variant:{required:!1,tsType:{name:"union",raw:'"flexible" | "small"',elements:[{name:"literal",value:'"flexible"'},{name:"literal",value:'"small"'}]},description:""}}};const E=g.forwardRef((s,o)=>{const{multiple:i,id:r,label:e,trackingProps:n,variant:a,...p}=s,m=g.useId(),k=i?"filer":"fil",c=P();if(!c)return t.jsx("p",{children:"Input must be placed inside a FileInputContextProvider."});const{accept:u,maxSizeBytes:w,onChange:d}=c,f=r||m;return t.jsxs(t.Fragment,{children:[t.jsx("label",{className:"jkl-button jkl-button--secondary",htmlFor:f,id:`${f}__add-btn`,children:e}),t.jsx("input",{...p,ref:o,id:f,accept:u,className:"jkl-sr-only",type:"file",multiple:i,value:"","data-track-component-name":z.FileInput,"data-track-id":n?.id,"data-track-accept":u,"data-track-multiple":i,"data-track-variant":a,...A(n?.extra,p),onChange:y=>{y.target.files&&d(y,[...y.target.files].map(N=>({file:N,state:void 0,validation:B(N,u,w),uploadProgress:0})))}}),t.jsxs("p",{className:"jkl-file-input__dropzone-hint",children:["eller slipp ",k," her"]})," "]})});E.displayName="Input";E.__docgenInfo={description:"",methods:[],displayName:"Input",props:{id:{required:!1,tsType:{name:"string"},description:""},label:{required:!0,tsType:{name:"string"},description:""},multiple:{required:!0,tsType:{name:"boolean"},description:""},trackingProps:{required:!1,tsType:{name:"signature",type:"object",raw:`{
    /**
     * En unik identifikator for komponenten som skal spores. Mappes til \`data-track-id\`.
     */
    id?: string;
    /**
     * Ekstra sporingsfelt utover de faste feltene over, for team som trenger å
     * spore egne, prosjektspesifikke detaljer. Hver nøkkel rendres som et eget
     * \`data-track-<kebab-case-nøkkel>\`-attributt i DOM-en, se \`getExtraTrackingAttributes\`.
     */
    extra?: Record<string, string | number | boolean>;
}`,signature:{properties:[{key:"id",value:{name:"string",required:!1},description:"En unik identifikator for komponenten som skal spores. Mappes til `data-track-id`."},{key:"extra",value:{name:"Record",elements:[{name:"string"},{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Record<string, string | number | boolean>",required:!1},description:"Ekstra sporingsfelt utover de faste feltene over, for team som trenger å\nspore egne, prosjektspesifikke detaljer. Hver nøkkel rendres som et eget\n`data-track-<kebab-case-nøkkel>`-attributt i DOM-en, se `getExtraTrackingAttributes`."}]}},description:""},variant:{required:!1,tsType:{name:"union",raw:'"flexible" | "small"',elements:[{name:"literal",value:'"flexible"'},{name:"literal",value:'"small"'}]},description:""}}};const F=g.forwardRef((s,o)=>{const{accept:i,className:r,children:e,id:n,value:a,multiple:p=!0,maxSizeBytes:m,onChange:k,variant:c,trackingProps:u,description:w,...d}=s,f=a.length>0,y={...d,description:[w,m!==void 0&&`Maks ${T(m)} per fil.`].filter(Boolean).join(" ")};return c==="small"?t.jsx(I,{context:{accept:i,onChange:k,maxSizeBytes:m,files:a},children:t.jsxs(R,{className:S("jkl-file-input","jkl-file-input--small",r,{"jkl-file-input--has-files":f}),...y,children:[t.jsx(h,{trackingProps:u,multiple:p,variant:c,children:t.jsx("div",{className:"jkl-file-input__call-to-action",children:t.jsx(E,{id:n,label:"Legg til fil",multiple:p,trackingProps:u,variant:c,ref:o})})}),a.length>0&&t.jsx("ul",{className:"jkl-file-input__files",children:e})]})}):t.jsx(I,{context:{accept:i,onChange:k,maxSizeBytes:m,files:a},children:t.jsx(R,{className:S("jkl-file-input",r,{"jkl-file-input--has-files":f}),...y,children:t.jsxs(h,{trackingProps:u,multiple:p,variant:c,children:[a.length>0&&t.jsx("ul",{className:"jkl-file-input__files",children:e}),t.jsx("div",{className:"jkl-file-input__call-to-action",children:t.jsx(E,{id:n,label:p&&f?"Legg til flere filer":"Legg til fil",multiple:p,trackingProps:u,variant:c,ref:o})})]})})})});F.displayName="FileInput";F.__docgenInfo={description:"",methods:[],displayName:"FileInput",props:{className:{required:!1,tsType:{name:"string"},description:""},id:{required:!1,tsType:{name:"string"},description:""},accept:{required:!1,tsType:{name:"union",raw:'"image/*" | ".pdf" | "image/*,.pdf" | HTMLInputElement["accept"]',elements:[{name:"literal",value:'"image/*"'},{name:"literal",value:'".pdf"'},{name:"literal",value:'"image/*,.pdf"'},{name:'HTMLInputElement["accept"]',raw:'HTMLInputElement["accept"]'}]},description:`En string som begrenser hvilke filtyper som kan velges.

Flere filtyper kan defineres som en kommaseparert liste.

@see https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file#accept`},maxSizeBytes:{required:!1,tsType:{name:"number"},description:""},multiple:{required:!1,tsType:{name:"boolean"},description:"@default true"},value:{required:!0,tsType:{name:"Array",elements:[{name:"UploadedFile"}],raw:"UploadedFile[]"},description:""},variant:{required:!1,tsType:{name:"union",raw:'"flexible" | "small"',elements:[{name:"literal",value:'"flexible"'},{name:"literal",value:'"small"'}]},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:`(
    e:
        | React.ChangeEvent<HTMLInputElement>
        | React.DragEvent<HTMLDivElement>,
    files: UploadedFile[],
) => void`,signature:{arguments:[{type:{name:"union",raw:`| React.ChangeEvent<HTMLInputElement>
| React.DragEvent<HTMLDivElement>`,elements:[{name:"ReactChangeEvent",raw:"React.ChangeEvent<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},{name:"ReactDragEvent",raw:"React.DragEvent<HTMLDivElement>",elements:[{name:"HTMLDivElement"}]}]},name:"e"},{type:{name:"Array",elements:[{name:"UploadedFile"}],raw:"UploadedFile[]"},name:"files"}],return:{name:"void"}}},description:""},trackingProps:{required:!1,tsType:{name:"signature",type:"object",raw:`{
    /**
     * En unik identifikator for komponenten som skal spores. Mappes til \`data-track-id\`.
     */
    id?: string;
    /**
     * Ekstra sporingsfelt utover de faste feltene over, for team som trenger å
     * spore egne, prosjektspesifikke detaljer. Hver nøkkel rendres som et eget
     * \`data-track-<kebab-case-nøkkel>\`-attributt i DOM-en, se \`getExtraTrackingAttributes\`.
     */
    extra?: Record<string, string | number | boolean>;
}`,signature:{properties:[{key:"id",value:{name:"string",required:!1},description:"En unik identifikator for komponenten som skal spores. Mappes til `data-track-id`."},{key:"extra",value:{name:"Record",elements:[{name:"string"},{name:"union",raw:"string | number | boolean",elements:[{name:"string"},{name:"number"},{name:"boolean"}]}],raw:"Record<string, string | number | boolean>",required:!1},description:"Ekstra sporingsfelt utover de faste feltene over, for team som trenger å\nspore egne, prosjektspesifikke detaljer. Hver nøkkel rendres som et eget\n`data-track-<kebab-case-nøkkel>`-attributt i DOM-en, se `getExtraTrackingAttributes`."}]}},description:""}},composes:["Omit"]};const pe={title:"Komponenter/File Input",component:F,subcomponents:{File:j,Dropzone:h},args:{variant:"flexible",value:[],onChange:console.info,legend:"Legg til fil",labelProps:{variant:"medium"},accept:"image/*,.pdf",maxSizeBytes:8e6}},v={name:"File Input",render:s=>{const[o,i]=g.useState([]);return t.jsx(F,{...s,id:"file-input-example",className:"jkl-spacing-16-24--bottom",value:o,onChange:(r,e)=>{i(n=>[...n,...e])},children:o.map(({state:r,file:e,validation:n},a)=>t.jsx(j,{fileName:e.name,fileType:e.type,fileSize:e.size,path:`/path/fil-${a}`,file:e,state:r,onRemove:r!=="loading"?p=>"":void 0},`${e.name}-${a}`))})}},b={name:"File Input med valgte filer",render:s=>{const[o,i]=g.useState([{file:{...l.args,lastModified:0,name:l.args.fileName,webkitRelativePath:l.args.path,size:l.args.fileSize,type:"png",arrayBuffer:()=>{throw new Error("Function not implemented.")},bytes:()=>{throw new Error("Function not implemented.")},slice:(r,e,n)=>{throw new Error("Function not implemented.")},stream:()=>{throw new Error("Function not implemented.")},text:()=>{throw new Error("Function not implemented.")}},state:void 0,uploadProgress:0},{file:{...l.args,lastModified:0,name:l.args.fileName,webkitRelativePath:l.args.path,size:l.args.fileSize,type:"png",arrayBuffer:()=>{throw new Error("Function not implemented.")},bytes:()=>{throw new Error("Function not implemented.")},slice:(r,e,n)=>{throw new Error("Function not implemented.")},stream:()=>{throw new Error("Function not implemented.")},text:()=>{throw new Error("Function not implemented.")}},state:void 0,uploadProgress:0},{file:{...l.args,lastModified:0,name:l.args.fileName,webkitRelativePath:l.args.path,size:l.args.fileSize,type:"png",arrayBuffer:()=>{throw new Error("Function not implemented.")},bytes:()=>{throw new Error("Function not implemented.")},slice:(r,e,n)=>{throw new Error("Function not implemented.")},stream:()=>{throw new Error("Function not implemented.")},text:()=>{throw new Error("Function not implemented.")}},state:void 0,uploadProgress:0}]);return t.jsx(F,{...s,id:"file-input-example",className:"jkl-spacing-16-24--bottom",value:o,onChange:(r,e)=>{i(n=>[...n,...e])},children:o.map(({state:r,file:e},n)=>t.jsx(j,{fileName:e.name,fileType:e.type,fileSize:e.size,path:e.webkitRelativePath,file:e,state:r,onRemove:r!=="loading"?a=>"":void 0},`${e.name}-${n}`))})}},x={name:"File Input og opplastingsknapp",render:s=>{const[o,i]=g.useState([{file:{...l.args,lastModified:0,name:l.args.fileName,webkitRelativePath:l.args.path,size:l.args.fileSize,type:"png",arrayBuffer:()=>{throw new Error("Function not implemented.")},bytes:()=>{throw new Error("Function not implemented.")},slice:(n,a,p)=>{throw new Error("Function not implemented.")},stream:()=>{throw new Error("Function not implemented.")},text:()=>{throw new Error("Function not implemented.")}},state:void 0,uploadProgress:0}]),[r,e]=g.useState(!1);return t.jsxs(_,{direction:"column",children:[t.jsx(F,{...s,id:"file-input-example",className:"jkl-spacing-16-24--bottom",value:o,onChange:(n,a)=>{i(p=>[...p,...a])},children:o.map(({state:n,file:a,validation:p},m)=>g.createElement(j,{...l.args,...M.args,key:`${a.name}-${m}`,fileName:a.name,fileType:a.type,fileSize:a.size,path:`/path/fil-${m}`,file:a,state:r?"loading":void 0}))}),t.jsx(D,{variant:"primary",onClick:()=>{e(!0),setTimeout(()=>{e(!1)},3e3)},loader:{showLoader:r,textDescription:"Laster opp fil(er)"},children:"Last opp"})]})}},me=["FileInputStory","FileInputWithFile","FileInputAndUploadButton"];v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "File Input",
  render: args => {
    const [files, setFiles] = useState<UploadedFile[]>([]);
    return <FileInput {...args} id="file-input-example" className="jkl-spacing-16-24--bottom" value={files} onChange={(_e, newFiles) => {
      setFiles(currentFiles => [...currentFiles, ...newFiles]);
    }}>
                {files.map(({
        state,
        file,
        validation
      }, index) => {
        return <File key={\`\${file.name}-\${index}\`} fileName={file.name} fileType={file.type} fileSize={file.size} path={\`/path/fil-\${index}\`} file={file} state={state} onRemove={state !== "loading" ? e => "" : undefined} />;
      })}
            </FileInput>;
  }
}`,...v.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "File Input med valgte filer",
  render: args => {
    const [files, setFiles] = useState<UploadedFile[]>([{
      file: {
        ...FileStory.args,
        lastModified: 0,
        name: FileStory.args.fileName,
        webkitRelativePath: FileStory.args.path,
        size: FileStory.args.fileSize,
        type: "png",
        arrayBuffer: (): Promise<ArrayBuffer> => {
          throw new Error("Function not implemented.");
        },
        bytes: (): Promise<Uint8Array<ArrayBuffer>> => {
          throw new Error("Function not implemented.");
        },
        slice: (start?: number, end?: number, contentType?: string): Blob => {
          throw new Error("Function not implemented.");
        },
        stream: (): ReadableStream<Uint8Array<ArrayBuffer>> => {
          throw new Error("Function not implemented.");
        },
        text: (): Promise<string> => {
          throw new Error("Function not implemented.");
        }
      },
      state: undefined,
      uploadProgress: 0
    }, {
      file: {
        ...FileStory.args,
        lastModified: 0,
        name: FileStory.args.fileName,
        webkitRelativePath: FileStory.args.path,
        size: FileStory.args.fileSize,
        type: "png",
        arrayBuffer: (): Promise<ArrayBuffer> => {
          throw new Error("Function not implemented.");
        },
        bytes: (): Promise<Uint8Array<ArrayBuffer>> => {
          throw new Error("Function not implemented.");
        },
        slice: (start?: number, end?: number, contentType?: string): Blob => {
          throw new Error("Function not implemented.");
        },
        stream: (): ReadableStream<Uint8Array<ArrayBuffer>> => {
          throw new Error("Function not implemented.");
        },
        text: (): Promise<string> => {
          throw new Error("Function not implemented.");
        }
      },
      state: undefined,
      uploadProgress: 0
    }, {
      file: {
        ...FileStory.args,
        lastModified: 0,
        name: FileStory.args.fileName,
        webkitRelativePath: FileStory.args.path,
        size: FileStory.args.fileSize,
        type: "png",
        arrayBuffer: (): Promise<ArrayBuffer> => {
          throw new Error("Function not implemented.");
        },
        bytes: (): Promise<Uint8Array<ArrayBuffer>> => {
          throw new Error("Function not implemented.");
        },
        slice: (start?: number, end?: number, contentType?: string): Blob => {
          throw new Error("Function not implemented.");
        },
        stream: (): ReadableStream<Uint8Array<ArrayBuffer>> => {
          throw new Error("Function not implemented.");
        },
        text: (): Promise<string> => {
          throw new Error("Function not implemented.");
        }
      },
      state: undefined,
      uploadProgress: 0
    }]);
    return <FileInput {...args} id="file-input-example" className="jkl-spacing-16-24--bottom" value={files} onChange={(_, newFiles) => {
      setFiles(currentFiles => [...currentFiles, ...newFiles]);
    }}>
                {files.map(({
        state,
        file
      }, index) => {
        return <File key={\`\${file.name}-\${index}\`} fileName={file.name} fileType={file.type} fileSize={file.size} path={file.webkitRelativePath} file={file} state={state} onRemove={state !== "loading" ? e => "" : undefined} />;
      })}
            </FileInput>;
  }
}`,...b.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "File Input og opplastingsknapp",
  render: args => {
    const [files, setFiles] = useState<UploadedFile[]>([{
      file: {
        ...FileStory.args,
        lastModified: 0,
        name: FileStory.args.fileName,
        webkitRelativePath: FileStory.args.path,
        size: FileStory.args.fileSize,
        type: "png",
        arrayBuffer: (): Promise<ArrayBuffer> => {
          throw new Error("Function not implemented.");
        },
        bytes: (): Promise<Uint8Array<ArrayBuffer>> => {
          throw new Error("Function not implemented.");
        },
        slice: (start?: number, end?: number, contentType?: string): Blob => {
          throw new Error("Function not implemented.");
        },
        stream: (): ReadableStream<Uint8Array<ArrayBuffer>> => {
          throw new Error("Function not implemented.");
        },
        text: (): Promise<string> => {
          throw new Error("Function not implemented.");
        }
      },
      state: undefined,
      uploadProgress: 0
    }]);
    const [uploading, setUploading] = useState(false);
    return <Flex direction="column">
                <FileInput {...args} id="file-input-example" className="jkl-spacing-16-24--bottom" value={files} onChange={(_e, newFiles) => {
        setFiles(currentFiles => [...currentFiles, ...newFiles]);
      }}>
                    {files.map(({
          state,
          file,
          validation
        }, index) => {
          return <File {...FileStory.args} {...FileDelete.args} key={\`\${file.name}-\${index}\`} fileName={file.name} fileType={file.type} fileSize={file.size} path={\`/path/fil-\${index}\`} file={file} state={uploading ? "loading" : undefined} />;
        })}
                </FileInput>
                <Button variant="primary" onClick={() => {
        setUploading(true);
        setTimeout(() => {
          setUploading(false);
        }, 3000);
      }} loader={{
        showLoader: uploading,
        textDescription: "Laster opp fil(er)"
      }}>
                    Last opp
                </Button>
            </Flex>;
  }
}`,...x.parameters?.docs?.source}}};export{x as FileInputAndUploadButton,v as FileInputStory,b as FileInputWithFile,me as __namedExportsOrder,pe as default};
