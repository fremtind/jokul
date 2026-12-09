import{j as e,R as u}from"./iframe-ihJi24Xa.js";import{C as c}from"./CardImage-BQKv210Q.js";import{d as p,I as x}from"./dog-1200-BiJ_QnJb.js";import{C as a}from"./Card-BiQUAglm.js";/* empty css               */import{F as r}from"./Flex-LJRK2--d.js";import{C as k}from"./CheckIcon-5gdro70_.js";import{C}from"./CopyIcon-B4V_IS8k.js";import{I as f}from"./Tag--bAgzw6_.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./SlotComponent-B_IJpVTz.js";import"./mergeRefs-_7lZvp9j.js";import"./types-BeH_R2e_.js";import"./Icon-BX2VaDt0.js";const F=["s","m","l","xl"],O={title:"Komponenter/Card",component:a,args:{clickable:!1,outlined:!1},argTypes:{outlined:{control:"boolean"},padding:{control:"select",options:F}}},s={name:"Card",args:{padding:"l",children:""},render:n=>e.jsx(a,{...n,children:e.jsx(r,{alignItems:"center",justifyContent:"center",style:{outline:"1px dashed #9747FF",height:"100px",aspectRatio:4/3,textAlign:"center",background:"#B4C9FFAA",color:"#9747FF",outlineOffset:"4px"},children:e.jsx("p",{className:"jkl-small",children:"Bytt meg"})})})},i={name:"Card med bilde",args:{padding:"m",children:"",clickable:!0,as:"a",href:"#","aria-label":"Se forsikringene mine","data-track-id":"se-forsikringer","data-track-label":"Se forsikringene mine",style:{maxWidth:"420px"}},render:({...n})=>e.jsxs(a,{...n,asChild:!1,children:[e.jsx(c,{src:p,alt:"",style:{overflow:"hidden",objectFit:"cover",aspectRatio:16/9}}),e.jsx(r,{direction:"column",gap:"s",children:e.jsxs(r,{direction:"column",gap:"xs",children:[e.jsx("p",{className:"jkl-heading-2",children:"Se forsikringene mine"}),e.jsx("p",{children:"Du vil alltid ha en oversikt over forsikringene dine på forsikringsoversikten."})]})})]})},l={name:"Card som knapp",args:{children:"FremtindSD",clickable:!0,padding:"l",as:"button"},render:({...n})=>{const[m,d]=u.useState(!1);function g(h){navigator.clipboard.writeText(h)}return e.jsx(a,{...n,"aria-live":"assertive",onClick:()=>{g(n.children?.toString()||"FremtindSD"),d(!0),setTimeout(()=>{d(!1)},3e3)},children:e.jsxs(r,{alignItems:"center",gap:"s",children:[e.jsx("p",{id:"kode",children:n.children}),m?e.jsx(k,{"aria-label":"Kopiert","aria-hidden":"false"}):e.jsx(C,{"aria-label":"Kopier kode","aria-hidden":"false"})]})})}},t={name:"Card som lenke",args:{as:"a",href:"#",padding:"l",asChild:!1,"aria-label":"Husforsikring","data-track-id":"husforsikring","data-track-label":"Husforsikring",children:e.jsxs(e.Fragment,{children:[e.jsxs(r,{direction:"column",gap:"none xl",children:[e.jsx("div",{children:e.jsx(f,{children:"Fornyelse"})}),e.jsxs(r,{direction:"column",gap:"s",children:[e.jsx("p",{className:"jkl-heading-2",children:"Hus"}),e.jsx("p",{children:"Kittel Nielsens vei 88 1163 Oslo"})]})]}),e.jsx("hr",{}),e.jsx(r,{children:e.jsx("p",{children:"311 kr/mnd"})})]}),clickable:!0}},o={name:"Card med heldekkende bilde",args:{children:e.jsx(c,{as:x,src:p,alt:"En hund",placement:"full"})},render:n=>e.jsx(a,{...n,style:{width:"500px"}})},B=["CardStory","ImageCard","CopyCard","LinkCard","FullImageCard"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Card",
  args: {
    padding: "l",
    children: ""
  },
  render: args => <Card {...args}>
            <Flex alignItems="center" justifyContent="center" style={{
      outline: "1px dashed #9747FF",
      height: "100px",
      aspectRatio: 4 / 3,
      textAlign: "center",
      background: "#B4C9FFAA",
      color: "#9747FF",
      outlineOffset: "4px"
    }}>
                <p className="jkl-small">Bytt meg</p>
            </Flex>
        </Card>
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Card med bilde",
  args: {
    padding: "m",
    children: "",
    clickable: true,
    as: "a",
    href: "#",
    "aria-label": "Se forsikringene mine",
    "data-track-id": "se-forsikringer",
    "data-track-label": "Se forsikringene mine",
    style: {
      maxWidth: "420px"
    }
  },
  render: ({
    ...args
  }) => <Card {...args} asChild={false}>
            <CardImage src={dog1200} alt="" style={{
      overflow: "hidden",
      objectFit: "cover",
      aspectRatio: 16 / 9
    }} />

            <Flex direction="column" gap="s">
                <Flex direction="column" gap="xs">
                    <p className="jkl-heading-2">Se forsikringene mine</p>
                    <p>
                        Du vil alltid ha en oversikt over forsikringene dine på
                        forsikringsoversikten.
                    </p>
                </Flex>
            </Flex>
        </Card>
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Card som knapp",
  args: {
    children: "FremtindSD",
    clickable: true,
    padding: "l",
    as: "button"
  },
  render: ({
    ...args
  }) => {
    const [hasCopied, setHasCopied] = React.useState(false);
    function copyToClipboard(text: string) {
      navigator.clipboard.writeText(text);
    }
    return <Card {...args} aria-live="assertive" onClick={() => {
      copyToClipboard(args.children?.toString() || "FremtindSD");
      setHasCopied(true);
      setTimeout(() => {
        setHasCopied(false);
      }, 3000);
    }}>
                <Flex alignItems="center" gap="s">
                    <p id="kode">{args.children}</p>
                    {hasCopied ? <CheckIcon aria-label="Kopiert" aria-hidden="false" /> : <CopyIcon aria-label="Kopier kode" aria-hidden="false" />}
                </Flex>
            </Card>;
  }
}`,...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "Card som lenke",
  args: {
    as: "a",
    href: "#",
    padding: "l",
    asChild: false,
    "aria-label": "Husforsikring",
    "data-track-id": "husforsikring",
    "data-track-label": "Husforsikring",
    children: <>
                <Flex direction="column" gap="none xl">
                    <div>
                        <InfoTag>Fornyelse</InfoTag>
                    </div>
                    <Flex direction="column" gap="s">
                        <p className="jkl-heading-2">Hus</p>
                        <p>Kittel Nielsens vei 88 1163 Oslo</p>
                    </Flex>
                </Flex>
                <hr />
                <Flex>
                    <p>311 kr/mnd</p>
                </Flex>
            </>,
    clickable: true
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Card med heldekkende bilde",
  args: {
    children: <CardImage as={Image} src={dog1200} alt="En hund" placement="full" />
  },
  render: args => <Card {...args} style={{
    width: "500px"
  }} />
}`,...o.parameters?.docs?.source}}};export{s as CardStory,l as CopyCard,o as FullImageCard,i as ImageCard,t as LinkCard,B as __namedExportsOrder,O as default};
