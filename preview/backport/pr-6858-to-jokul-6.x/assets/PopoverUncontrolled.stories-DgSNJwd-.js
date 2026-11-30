import{j as e,r as s}from"./iframe-pwjCLQBd.js";import{P as r}from"./Popover-DyJKnj39.js";/* empty css               *//* empty css               */import"./preload-helper-PPVm8Dsz.js";import"./floating-ui.react-By7B4X61.js";import"./index-BpgjJFP5.js";import"./index-Bnw_SeYW.js";import"./clsx-B-dksMZM.js";import"./getThemeAndSize-CZAj3IXt.js";import"./types-BlFGa32c.js";const C={title:"Komponenter/Popover/PopoverUncontrolled",component:r},a=n=>{const[t,p]=s.useState(!1);return e.jsxs(r,{...n,open:t,onOpenChange:p,children:[e.jsx(r.Trigger,{onClick:()=>p(!t),"aria-expanded":t,asChild:!0,children:"Åpne popover"}),e.jsx(r.Content,{padding:24,children:"Dette er innholdet i Popover"})]})},o={args:{open:!1,onOpenChange:()=>{},roleOptions:{role:"menu"}},render:n=>e.jsx(a,{...n})},O=["PopoverUncontrolled"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    open: false,
    onOpenChange: () => {},
    roleOptions: {
      role: "menu"
    }
  },
  render: args => <PopoverUncontrolledComponent {...args} />
}`,...o.parameters?.docs?.source}}};export{o as PopoverUncontrolled,O as __namedExportsOrder,C as default};
