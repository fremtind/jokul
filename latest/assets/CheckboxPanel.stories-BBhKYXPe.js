import{r as u,j as e}from"./iframe-B5V2VMI1.js";import{I as p}from"./InputPanel-CYy7vqsW.js";import{F as k}from"./Flex-CG9eGCK7.js";import{F as c}from"./FieldGroup-Bk3h93yf.js";import{B as m}from"./Button-CvNRtkDi.js";const n=u.forwardRef(function(r,d){return e.jsx(p,{...r,ref:d,type:"checkbox"})});try{n.displayName="CheckboxPanel",n.__docgenInfo={description:"",displayName:"CheckboxPanel",filePath:"/home/runner/work/jokul/jokul/packages/jokul/src/components/checkbox-panel/CheckboxPanel.tsx",methods:[],props:{trackingProps:{defaultValue:null,declarations:[{fileName:"jokul/packages/jokul/src/components/input-panel/types.ts",name:"TypeLiteral"}],description:"",name:"trackingProps",required:!1,tags:{},type:{name:"Tracking"}},label:{defaultValue:null,declarations:[{fileName:"jokul/packages/jokul/src/components/input-panel/types.ts",name:"TypeLiteral"}],description:"",name:"label",required:!0,tags:{},type:{name:"string"}},disabled:{defaultValue:null,declarations:[{fileName:"jokul/packages/jokul/src/utilities/types.ts",name:"WithDisabled"}],description:`Deaktiverer kontrollen.

Bruk den bare i interne verktøy, aldri i kundeflyter. En deaktivert kontroll
forklarer ikke hvorfor den er låst eller hva som må til for å låse den opp,
og den dempede kontrasten gjør den vanskelig å lese. Skal et valg ikke være
tilgjengelig for kunden, la det heller være ute av skjemaet, eller forklar
kravet med \`description\` eller \`errorLabel\`.`,name:"disabled",parent:{fileName:"jokul/packages/jokul/src/utilities/types.ts",name:"WithDisabled"},required:!1,tags:{},type:{name:"boolean"}},"data-size":{defaultValue:null,declarations:[{fileName:"jokul/packages/jokul/src/utilities/types.ts",name:"JokulModes"}],description:"",name:"data-size",parent:{fileName:"jokul/packages/jokul/src/utilities/types.ts",name:"JokulModes"},required:!1,tags:{},type:{name:"enum",raw:'"small" | "medium" | "large"',value:[{value:'"small"'},{value:'"medium"'},{value:'"large"'}]}},description:{defaultValue:null,declarations:[{fileName:"jokul/packages/jokul/src/components/input-panel/types.ts",name:"TypeLiteral"}],description:"",name:"description",required:!1,tags:{},type:{name:"ReactNode"}},"data-brand":{defaultValue:null,declarations:[{fileName:"jokul/packages/jokul/src/utilities/types.ts",name:"JokulModes"}],description:"",name:"data-brand",parent:{fileName:"jokul/packages/jokul/src/utilities/types.ts",name:"JokulModes"},required:!1,tags:{},type:{name:"enum",raw:'"dnb" | "eika" | "sparebank1" | "fremtind" | "aurskog" | "bien" | "haugesund" | "melhus" | "odal" | "oppdal" | "penni" | "roros" | "rogaland" | "skagerak" | "skudenes" | "sparebanken-nordafor" | "tinde" | "trogstad" | "trondelag"',value:[{value:'"dnb"'},{value:'"eika"'},{value:'"sparebank1"'},{value:'"fremtind"'},{value:'"aurskog"'},{value:'"bien"'},{value:'"haugesund"'},{value:'"melhus"'},{value:'"odal"'},{value:'"oppdal"'},{value:'"penni"'},{value:'"roros"'},{value:'"rogaland"'},{value:'"skagerak"'},{value:'"skudenes"'},{value:'"sparebanken-nordafor"'},{value:'"tinde"'},{value:'"trogstad"'},{value:'"trondelag"'}]}},"data-theme":{defaultValue:null,declarations:[{fileName:"jokul/packages/jokul/src/utilities/types.ts",name:"JokulModes"}],description:"",name:"data-theme",parent:{fileName:"jokul/packages/jokul/src/utilities/types.ts",name:"JokulModes"},required:!1,tags:{},type:{name:"enum",raw:'"light" | "dark"',value:[{value:'"light"'},{value:'"dark"'}]}},"data-color":{defaultValue:null,declarations:[{fileName:"jokul/packages/jokul/src/utilities/types.ts",name:"JokulModes"}],description:"",name:"data-color",parent:{fileName:"jokul/packages/jokul/src/utilities/types.ts",name:"JokulModes"},required:!1,tags:{},type:{name:"enum",raw:'"error" | "info" | "warning" | "success"',value:[{value:'"error"'},{value:'"info"'},{value:'"warning"'},{value:'"success"'}]}},amount:{defaultValue:null,declarations:[{fileName:"jokul/packages/jokul/src/components/input-panel/types.ts",name:"TypeLiteral"}],description:"Viser pris til høyre i panelet",name:"amount",required:!1,tags:{},type:{name:"string"}},alwaysOpen:{defaultValue:null,declarations:[{fileName:"jokul/packages/jokul/src/components/input-panel/types.ts",name:"TypeLiteral"}],description:"",name:"alwaysOpen",required:!1,tags:{deprecated:"fjernet for å gi brukeren den fulle konteksten rundt valget hele tiden."},type:{name:"boolean"}},extraLabel:{defaultValue:null,declarations:[{fileName:"jokul/packages/jokul/src/components/input-panel/types.ts",name:"TypeLiteral"}],description:"",name:"extraLabel",required:!1,tags:{deprecated:"bruk {@link amount } for tilsvarende funksjonalitet."},type:{name:"string"}}},tags:{}}}catch{}const g={title:"Komponenter/CheckboxPanel",component:n,args:{label:"Livsforsikring",description:"Gir dine etterlatte en engangsutbetaling hvis du dør. Pengene kan de for eksempel bruke til å nedbetale lån og tilpasse seg en ny livssituasjon.",amount:"xxx kr/mnd",value:"Livsforsikring",name:"Dekning",alwaysOpen:!0,"aria-invalid":!1},decorators:[a=>e.jsx("form",{name:"test",children:e.jsx(a,{})})]},l={},s={args:{disabled:!0}},t={name:"Disabled og avkrysset",args:{disabled:!0,defaultChecked:!0}},i={name:"Velg dekning for reiseforsikring",render:a=>e.jsxs(k,{gap:"xs",direction:"column",as:c,legend:"Velg dekninger",children:[e.jsx(n,{...a,name:"dekning",label:"Reisegods",value:"Reisegods"}),e.jsx(n,{...a,name:"dekning",label:"Avbestilling",value:"Avbestilling",description:`Gir erstatning for reiseutgifter hvis du må avbestille
                    reisen på grunn av akutt sykdom eller andre uforutsette
                    hendelser.`}),e.jsx(n,{...a,name:"dekning",label:"Ulykkesdekning",value:"Ulykke",description:`Gir en engangsutbetaling ved varig medisinsk invaliditet
                    eller død som følge av en ulykke på reisen.`})]})},o={name:"Controlled",render:a=>{const[r,d]=u.useState(!0);return e.jsxs(k,{gap:"xs",direction:"column",as:c,legend:"Velg dekninger",children:[e.jsx(n,{...a,name:"dekning",label:"Reisegods",amount:"35 kr/mnd",value:"Reisegods",checked:r,description:`Gir erstatning for reiseutgifter hvis du må avbestille
                    reisen på grunn av akutt sykdom eller andre uforutsette
                    hendelser.`}),e.jsx(n,{...a,name:"dekning",label:"Ulykkesdekning",amount:"40 kr/mnd",value:"Ulykke",checked:r,description:`Gir en engangsutbetaling ved varig medisinsk invaliditet
                    eller død som følge av en ulykke på reisen.`}),e.jsx(m,{variant:"ghost",onClick:()=>d(!r),type:"button",children:"Check"})]})}},v=["CheckboxPanelStory","Disabled","DisabledAvkrysset","VelgDekningForReiseforsikring","ControlledCheckboxPanel"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "Disabled og avkrysset",
  args: {
    disabled: true,
    defaultChecked: true
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Velg dekning for reiseforsikring",
  render: args => {
    return <Flex gap="xs" direction="column" as={FieldGroup} legend="Velg dekninger">
                <CheckboxPanelComponent {...args} name="dekning" label="Reisegods" value="Reisegods" />
                <CheckboxPanelComponent {...args} name="dekning" label="Avbestilling" value="Avbestilling" description="Gir erstatning for reiseutgifter hvis du må avbestille
                    reisen på grunn av akutt sykdom eller andre uforutsette
                    hendelser." />
                <CheckboxPanelComponent {...args} name="dekning" label="Ulykkesdekning" value="Ulykke" description="Gir en engangsutbetaling ved varig medisinsk invaliditet
                    eller død som følge av en ulykke på reisen." />
            </Flex>;
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Controlled",
  render: args => {
    const [checked, setChecked] = useState(true);
    return <Flex gap="xs" direction="column" as={FieldGroup} legend="Velg dekninger">
                <CheckboxPanelComponent {...args} name="dekning" label="Reisegods" amount="35 kr/mnd" value="Reisegods" checked={checked} description="Gir erstatning for reiseutgifter hvis du må avbestille
                    reisen på grunn av akutt sykdom eller andre uforutsette
                    hendelser." />
                <CheckboxPanelComponent {...args} name="dekning" label="Ulykkesdekning" amount="40 kr/mnd" value="Ulykke" checked={checked} description="Gir en engangsutbetaling ved varig medisinsk invaliditet
                    eller død som følge av en ulykke på reisen." />
                <Button variant="ghost" onClick={() => setChecked(!checked)} type="button">
                    Check
                </Button>
            </Flex>;
  }
}`,...o.parameters?.docs?.source}}};const j=Object.freeze(Object.defineProperty({__proto__:null,CheckboxPanelStory:l,ControlledCheckboxPanel:o,Disabled:s,DisabledAvkrysset:t,VelgDekningForReiseforsikring:i,__namedExportsOrder:v,default:g},Symbol.toStringTag,{value:"Module"}));export{n as C,l as a,j as b};
