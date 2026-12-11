import{j as t,R as b}from"./iframe-DKZXiouq.js";import{c as f}from"./clsx-B-dksMZM.js";import{S as v,E as h}from"./SuccessIcon-BQOWpbhK.js";import{W as k}from"./WarningIcon-CmpoyMit.js";import{T as y}from"./Text-g35udbOr.js";const I={error:h,success:v,warning:k,help:b.Fragment},g=({id:l,helpLabel:e,errorLabel:r,label:o,labelType:s="help",className:i,srOnly:p,...d})=>{const n=s==="help"||e&&!r,a=r||e||o,c=a?f("jkl-form-support-label",i,{"jkl-sr-only":p}):"jkl-dormant-form-support-label",u=a?d:{},m=I[s];return t.jsxs(y,{short:!0,size:"s",subdued:!!n,id:l,...u,className:c,"data-color":n?void 0:s,children:[t.jsx(m,{className:n?void 0:"jkl-form-support-label__icon"}),r||e||o]})};g.__docgenInfo={description:"",methods:[],displayName:"SupportLabel",props:{id:{required:!0,tsType:{name:"string"},description:`En ID er påkrevd for å kunne referere til SupportLabel med aria-describedby.

@example
 \`\`\`tsx
 const uid = useId();
 const supportId = useId();
 const hasSupportText = helpLabel || errorLabel;
 const describedBy = hasSupportText ? supportId : undefined;

 return (
   <div>
     <Label standAlone htmlFor={uid}>
       Velg en tekst
     </Label>
     <select
       id={uid}
       aria-describedby={describedBy}
     >
       <option value="e">Example</option>
     </select>
     <SupportLabel
       id={supportId}
       label={errorLabel}
       labelType="error"
     />
   </div>
 );
 \`\`\``},helpLabel:{required:!1,tsType:{name:"ReactNode"},description:"@deprecated Bruk `label` for å få samme resultat."},errorLabel:{required:!1,tsType:{name:"ReactNode"},description:'@deprecated Bruk `label` og `labelType="warning"` for å få samme resultat.'},label:{required:!1,tsType:{name:"ReactNode"},description:""},labelType:{required:!1,tsType:{name:"union",raw:'"help" | "error" | "warning" | "success"',elements:[{name:"literal",value:'"help"'},{name:"literal",value:'"error"'},{name:"literal",value:'"warning"'},{name:"literal",value:'"success"'}]},description:`Bestemmer hvilket ikon som skal vises:

- "help" viser ikke noe ikon
- "warning" viser WarningIcon, det som tidligere ble vist med \`errorLabel\`
- "error" viser ErrorIcon
- "success" viser SuccessIcon

@default "help"`,defaultValue:{value:'"help"',computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},srOnly:{required:!1,tsType:{name:"boolean"},description:""}}};export{g as S};
