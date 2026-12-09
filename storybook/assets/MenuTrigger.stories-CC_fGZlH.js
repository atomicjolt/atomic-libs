import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,n,r}from"./iframe-FIEQ12dw.js";import{n as i,t as a}from"./MaterialIcon.component-NQgr_XAb.js";import{n as o,t as s}from"./IconButton.component-An37XzfB.js";import{n as c,t as l}from"./Button.component-y9hDaYas.js";import{n as u,t as d}from"./Popover.component-CtghqIQe.js";import{a as f,t as p}from"./Collection-Bf_anjs9.js";import{n as m,t as h}from"./MenuTrigger-QvVBzVoH.js";import{n as g,t as _}from"./Menu.component-DzS-fHye.js";import{C as v,m as y}from"./helpers-B5OrYhd_.js";var b,x,S,C,w;function T(){return(T=e((()=>{n(),g(),m(),c(),o(),i(),u(),v(),f(),b=t(),x=r.meta({title:`Actions/Menus/MenuTrigger`,component:h,parameters:{layout:`centered`},args:{children:void 0},argTypes:{...y,children:{control:!1,description:`The trigger element followed by a Popover containing a Menu`},trigger:{control:`select`,options:[`press`,`longPress`],description:`The trigger type for opening the menu.`,table:{defaultValue:{summary:`"press"`}}}}}),S=x.story({render:e=>(0,b.jsxs)(h,{...e,children:[(0,b.jsxs)(l,{children:[`Open Me`,(0,b.jsx)(a,{icon:`arrow_drop_down`})]},`button`),(0,b.jsx)(d,{placement:`bottom left`,children:(0,b.jsxs)(_,{children:[(0,b.jsx)(p,{onAction:()=>alert(`Item 1`),children:`Item 1`}),(0,b.jsx)(p,{onAction:()=>alert(`Item 2`),children:`Item 2`}),(0,b.jsx)(p,{onAction:()=>alert(`Item 3`),children:`Item 3`})]})},`popover`)]})}),C=x.story({render:e=>(0,b.jsxs)(h,{...e,children:[(0,b.jsx)(s,{icon:`arrow_drop_down`,"aria-label":`Open menu`},`button`),(0,b.jsx)(d,{placement:`bottom left`,children:(0,b.jsxs)(_,{children:[(0,b.jsx)(p,{onAction:()=>alert(`Item 1`),children:`Item 1`}),(0,b.jsx)(p,{onAction:()=>alert(`Item 2`),children:`Item 2`}),(0,b.jsx)(p,{onAction:()=>alert(`Item 3`),children:`Item 3`})]})},`popover`)]})}),w=[`Primary`,`IconButtonTrigger`],S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <MenuTrigger {...args}>
      <Button key="button">
        Open Me
        <MaterialIcon icon="arrow_drop_down" />
      </Button>
      <Popover placement="bottom left" key="popover">
        <Menu>
          <Item onAction={() => alert("Item 1")}>Item 1</Item>
          <Item onAction={() => alert("Item 2")}>Item 2</Item>
          <Item onAction={() => alert("Item 3")}>Item 3</Item>
        </Menu>
      </Popover>
    </MenuTrigger>
  ),
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <MenuTrigger {...args}>
      <IconButton key="button" icon="arrow_drop_down" aria-label="Open menu" />
      <Popover placement="bottom left" key="popover">
        <Menu>
          <Item onAction={() => alert("Item 1")}>Item 1</Item>
          <Item onAction={() => alert("Item 2")}>Item 2</Item>
          <Item onAction={() => alert("Item 3")}>Item 3</Item>
        </Menu>
      </Popover>
    </MenuTrigger>
  ),
})`,...C.input.parameters?.docs?.source}}}})))()}T();export{C as IconButtonTrigger,S as Primary,w as __namedExportsOrder};