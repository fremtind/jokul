import{j as e,r as S}from"./iframe-DrbxD2HV.js";import{F as h}from"./FieldGroup-DIe7Foiw.js";import{S as n,a as s}from"./SegmentedControlButton-nQ5lIgS-.js";/* empty css               *//* empty css               *//* empty css               */import{L as g,C as c,a as C}from"./ListItem-ilr3sJkj.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./useId-CQs5MtZ7.js";import"./Label-SFD9XCBK.js";import"./SupportLabel-D9WEcMgO.js";import"./SuccessIcon-PZCFEdIo.js";import"./Icon-bfVtkoQq.js";import"./types-BlFGa32c.js";import"./WarningIcon-DhW6Rlrs.js";import"./Text-C-MYv_Dq.js";import"./RadioButton-CvsSfemX.js";import"./BaseRadioButton-bbL-QLHX.js";const K={title:"Komponenter/SegmentedControl",component:s,subcomponents:{FieldGroup:h,SegmentedControlButton:n},args:{labelProps:{srOnly:!1,variant:"small"}}},r=["Dekker","Dekker ikke"],o={name:"Segmented Control",args:{legend:"Segmented Control"},render:t=>e.jsxs(s,{...t,children:[e.jsx(n,{value:"Vi",name:"basic",defaultChecked:!0,children:"Vi"}),e.jsx(n,{value:"Står",name:"basic",children:"Står"}),e.jsx(n,{value:"Sammen",name:"basic",children:"Sammen"})]})},l={args:{legend:"Hele kontrollen er disabled"},render:t=>e.jsxs(s,{...t,children:[e.jsx(n,{value:"Vi",name:"disabled",defaultChecked:!0,disabled:!0,children:"Vi"}),e.jsx(n,{value:"Står",name:"disabled",disabled:!0,children:"Står"}),e.jsx(n,{value:"Sammen",name:"disabled",disabled:!0,children:"Sammen"})]})},i={name:"Enkelt valg disabled",args:{legend:"Ett av valgene er utilgjengelig"},render:t=>e.jsxs(s,{...t,children:[e.jsx(n,{value:"Vi",name:"partial",defaultChecked:!0,children:"Vi"}),e.jsx(n,{value:"Står",name:"partial",disabled:!0,children:"Står"}),e.jsx(n,{value:"Sammen",name:"partial",children:"Sammen"})]})},a={name:"Dekningsoversikt",args:{legend:"Velg hva som vises",defaultValue:r[0]},argTypes:{defaultValue:{control:"select",options:[...r,...r.keys()]}},render:t=>{const[m,u]=S.useState(t.defaultValue),v=e.jsxs(g,{children:[e.jsx(c,{children:"avtalt erstatning hvis hunder dør eller må avlives som følge av ulykke eller sykdom"}),e.jsx(c,{children:"forsvinning og tyveri"})]}),p=e.jsx(g,{children:e.jsx(C,{children:"hvis hunden må avlives på grunn av atferdsproblemer, for eksempel nervøsitet eller aggresjon"})});return e.jsxs(e.Fragment,{children:[e.jsx(s,{...t,children:r.map(d=>e.jsx(n,{value:d,name:"temavalg",onChange:k=>u(k.target.value),children:d},d))}),e.jsxs("div",{style:{maxWidth:"60ch",display:"flex",gap:"24px",flexDirection:"column",marginBlockStart:"24px"},children:[m===r[0]&&v,m===r[1]&&p]})]})}},P=["Basic","Disabled","EnkeltValgDisabled","Dekningsoversikt"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Segmented Control",
  args: {
    legend: "Segmented Control"
  },
  render: args => <SegmentedControl {...args}>
            <SegmentedControlButton value="Vi" name="basic" defaultChecked>
                Vi
            </SegmentedControlButton>
            <SegmentedControlButton value="Står" name="basic">
                Står
            </SegmentedControlButton>
            <SegmentedControlButton value="Sammen" name="basic">
                Sammen
            </SegmentedControlButton>
        </SegmentedControl>
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    legend: "Hele kontrollen er disabled"
  },
  render: args => <SegmentedControl {...args}>
            <SegmentedControlButton value="Vi" name="disabled" defaultChecked disabled>
                Vi
            </SegmentedControlButton>
            <SegmentedControlButton value="Står" name="disabled" disabled>
                Står
            </SegmentedControlButton>
            <SegmentedControlButton value="Sammen" name="disabled" disabled>
                Sammen
            </SegmentedControlButton>
        </SegmentedControl>
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Enkelt valg disabled",
  args: {
    legend: "Ett av valgene er utilgjengelig"
  },
  render: args => <SegmentedControl {...args}>
            <SegmentedControlButton value="Vi" name="partial" defaultChecked>
                Vi
            </SegmentedControlButton>
            <SegmentedControlButton value="Står" name="partial" disabled>
                Står
            </SegmentedControlButton>
            <SegmentedControlButton value="Sammen" name="partial">
                Sammen
            </SegmentedControlButton>
        </SegmentedControl>
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "Dekningsoversikt",
  args: {
    legend: "Velg hva som vises",
    defaultValue: coverageChoices[0]
  },
  argTypes: {
    defaultValue: {
      control: "select",
      options: [...coverageChoices, ...coverageChoices.keys()]
    }
  },
  render: args => {
    const [value, setValue] = useState(args.defaultValue);
    const dekkesListe = <List>
                <CheckListItem>
                    avtalt erstatning hvis hunder dør eller må avlives som følge
                    av ulykke eller sykdom
                </CheckListItem>
                <CheckListItem>forsvinning og tyveri</CheckListItem>
            </List>;
    const dekkesIkkeListe = <List>
                <CrossListItem>
                    hvis hunden må avlives på grunn av atferdsproblemer, for
                    eksempel nervøsitet eller aggresjon
                </CrossListItem>
            </List>;
    return <>
                <SegmentedControl {...args}>
                    {coverageChoices.map(choice => <SegmentedControlButton value={choice} key={choice} name="temavalg" onChange={e => setValue(e.target.value)}>
                            {choice}
                        </SegmentedControlButton>)}
                </SegmentedControl>
                <div style={{
        maxWidth: "60ch",
        display: "flex",
        gap: "24px",
        flexDirection: "column",
        marginBlockStart: "24px"
      }}>
                    {value === coverageChoices[0] && dekkesListe}
                    {value === coverageChoices[1] && dekkesIkkeListe}
                </div>
            </>;
  }
}`,...a.parameters?.docs?.source},description:{story:"Viser hvordan du bruker `useState` til å holde valgt knapp og dekningslisten\ni takt når brukeren bytter mellom «Dekkes» og «Dekkes ikke».",...a.parameters?.docs?.description}}};export{o as Basic,a as Dekningsoversikt,l as Disabled,i as EnkeltValgDisabled,P as __namedExportsOrder,K as default};
