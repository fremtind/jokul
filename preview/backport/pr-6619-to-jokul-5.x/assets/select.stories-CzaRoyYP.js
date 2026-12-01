import{j as e}from"./iframe-D5lSXblR.js";import{C as m}from"./Card-eqhCCT_V.js";import{E as c,a as u}from"./ExpandablePanel-DoF96PSK.js";import{E as g}from"./Expander-C5vsKdUA.js";import{P as d}from"./PopupTip-DoYjCNQC.js";import{S as s}from"./Select-Ds-50_Jk.js";/* empty css               *//* empty css               *//* empty css               */import{F as v}from"./Flex-CFVHrcIt.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./SlotComponent-BQga2LsA.js";import"./mergeRefs-_7lZvp9j.js";import"./types-IsTkoTmK.js";import"./useAnimatedHeightBetween-D0AFUEbe.js";import"./tokens-CW-NfdIE.js";import"./useBrowserPreferences-CD8kG58-.js";import"./usePreviousValue-BUuw4Ctw.js";import"./ChevronDownIcon-BrxP6kwX.js";import"./Icon--IYcVa2z.js";import"./ChevronUpIcon-Xhlz_KZl.js";import"./QuestionIcon-BL43ZJ9E.js";import"./TooltipTrigger-BkBkcdUI.js";import"./floating-ui.react-Ckya7F-9.js";import"./index-CvtX7mKZ.js";import"./index-B95h098K.js";import"./TooltipContent-ZxE_boQy.js";import"./useId-CuJ6CFVq.js";import"./getThemeAndSize-CZAj3IXt.js";import"./useListNavigation-MLJCq-dv.js";import"./valuePair-Bn6SadUn.js";import"./ArrowVerticalAnimated-J2Nquiwi.js";import"./ArrowDownIcon-C9uN2IMA.js";import"./InputGroup-DE3ez-et.js";import"./Label-BDntohaS.js";import"./SupportLabel-CkP5DdHY.js";import"./SuccessIcon-BWXvouvV.js";import"./WarningIcon-B4aqVOIg.js";import"./Popover-CTD2cffF.js";const ne={title:"Komponenter/Select",component:s,subcomponents:{PopupTip:d},argTypes:{className:{table:{disable:!0}},id:{table:{disable:!0}},"data-testautoid":{table:{disable:!0}},onBlur:{table:{disable:!0}},onFocus:{table:{disable:!0}},onChange:{table:{disable:!0}},searchable:{control:"boolean"}},args:{name:"Select",label:"Hvilket merke er telefonen?",description:"Du kan kun velge ett merke",items:[{value:"Apple",label:"Apple"},{value:"Samsung",label:"Samsung"},{value:"Google",label:"Google"},{value:"OnePlus",label:"OnePlus"},{value:"Nokia",label:"Nokia"},{value:"Annet",label:"Annet"}],defaultPrompt:"Velg merke",inline:!1,invalid:!1,labelProps:{srOnly:!1,variant:"small"},maxShownOptions:12,width:"20ch",searchable:!1}},o={name:"Select"},i={args:{disabled:!0,value:"Apple"}},l={name:"Select med mange valg",args:{label:"Hva jobber du som?",items:["Frontend-utvikler","Backend-utvikler","Visuell designer","Interaksjonsdesigner","Tjenestedesigner"],inline:!0,value:"Frontend-utvikler",description:"",helpLabel:""},render:r=>e.jsxs(v,{gap:"xs",alignItems:"center",children:[e.jsx("p",{children:"Jeg jobber som"}),e.jsx(s,{...r}),e.jsx("p",{children:"hos Fremtind Forsikring."})]})},p={args:{tooltip:e.jsx(d,{content:"Er du usikker på hvilket merke du har kan du velge Annet"})}},n={name:"I et Card",parameters:{docs:{description:{story:"Tidligere ble lista klippet fordi `Card` har `overflow: clip`. Lista rendres nå i en portal og vises uavhengig av forelderens overflow."}}},render:r=>e.jsx(m,{padding:"m",style:{width:"20rem"},children:e.jsx(s,{...r})})},t={name:"I en ExpandablePanel",parameters:{docs:{description:{story:"Tidligere ble lista klippet av panelets `overflow: hidden` når innholdet i panelet var lavt. Etter endringen rendres lista i en portal og vises som forventet."}}},render:r=>e.jsx("div",{style:{width:"30rem"},children:e.jsxs(c,{children:[e.jsx(g,{children:"Velg telefonmerke"}),e.jsx(u,{children:e.jsx(s,{...r})})]})})},a={name:"Nederst på siden (flipper opp)",parameters:{docs:{description:{story:"Floating-ui-middlewaren `flip` snur listen over knappen når det ikke er plass under. Scroll Select ned mot bunnen av viewporten for å se effekten."}}},render:r=>e.jsx("div",{style:{height:"120dvh"},children:e.jsx("div",{style:{position:"absolute",bottom:"1rem",left:"1rem"},children:e.jsx(s,{...r})})})},te=["SelectStory","Disabled","ManyOptions","SelectMedTooltip","SelectIKort","SelectIExpandablePanel","SelectNederstPaSiden"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Select"
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    value: "Apple"
  }
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Select med mange valg",
  args: {
    label: "Hva jobber du som?",
    items: ["Frontend-utvikler", "Backend-utvikler", "Visuell designer", "Interaksjonsdesigner", "Tjenestedesigner"],
    inline: true,
    value: "Frontend-utvikler",
    description: "",
    helpLabel: ""
  },
  render: args => {
    return <Flex gap="xs" alignItems="center">
                <p>Jeg jobber som</p>
                <Select {...args} />
                <p>hos Fremtind Forsikring.</p>
            </Flex>;
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    tooltip: <PopupTip content={"Er du usikker på hvilket merke du har kan du velge Annet"} />
  }
}`,...p.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "I et Card",
  parameters: {
    docs: {
      description: {
        story: "Tidligere ble lista klippet fordi \`Card\` har " + "\`overflow: clip\`. Lista rendres nå i en portal og " + "vises uavhengig av forelderens overflow."
      }
    }
  },
  render: args => <Card padding="m" style={{
    width: "20rem"
  }}>
            <Select {...args} />
        </Card>
}`,...n.parameters?.docs?.source},description:{story:"Demonstrerer at nedtrekkslisten ikke lenger klippes av en `Card` med\nbegrenset høyde (issue #5976).",...n.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "I en ExpandablePanel",
  parameters: {
    docs: {
      description: {
        story: "Tidligere ble lista klippet av panelets \`overflow: " + "hidden\` når innholdet i panelet var lavt. Etter " + "endringen rendres lista i en portal og vises som forventet."
      }
    }
  },
  render: args => <div style={{
    width: "30rem"
  }}>
            <ExpandablePanel>
                <Expander>Velg telefonmerke</Expander>
                <ExpandablePanelContent>
                    <Select {...args} />
                </ExpandablePanelContent>
            </ExpandablePanel>
        </div>
}`,...t.parameters?.docs?.source},description:{story:"Demonstrerer at nedtrekkslisten ikke lenger klippes av en\n`ExpandablePanel` (issue #4583).",...t.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "Nederst på siden (flipper opp)",
  parameters: {
    docs: {
      description: {
        story: "Floating-ui-middlewaren \`flip\` snur listen over " + "knappen når det ikke er plass under. Scroll Select " + "ned mot bunnen av viewporten for å se effekten."
      }
    }
  },
  render: args => <div style={{
    height: "120dvh"
  }}>
            <div style={{
      position: "absolute",
      bottom: "1rem",
      left: "1rem"
    }}>
                <Select {...args} />
            </div>
        </div>
}`,...a.parameters?.docs?.source},description:{story:`Demonstrerer auto-flip: når Select er nederst i viewporten, åpner lista
seg over knappen i stedet for under, slik at hele lista alltid er synlig
(issue #3775).`,...a.parameters?.docs?.description}}};export{i as Disabled,l as ManyOptions,t as SelectIExpandablePanel,n as SelectIKort,p as SelectMedTooltip,a as SelectNederstPaSiden,o as SelectStory,te as __namedExportsOrder,ne as default};
