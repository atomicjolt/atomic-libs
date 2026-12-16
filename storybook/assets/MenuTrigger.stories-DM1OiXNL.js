import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,St as n,n as r,r as i,zt as a}from"./iframe-DUNBFU4O.js";import{n as o,t as s}from"./MaterialIcon.component-B3GhWlie.js";import{n as c,t as l}from"./IconButton.component-CK1ghdik.js";import{n as u,t as d}from"./Button.component-CFPVkTwx.js";import{a as f,t as p}from"./Collection-CBcD_V8_.js";import{n as m,t as h}from"./MenuTrigger-CAlV5Uvk.js";import{n as g,t as _}from"./Menu.component-BYgO10EV.js";import{n as v,t as y}from"./Popover.component-ISvFoH-W.js";import{c as b,f as x}from"./helpers-CEMSm09r.js";var S,C,w,T,E,D;function O(){return(O=e((()=>{a(),r(),g(),m(),u(),c(),o(),v(),x(),f(),S=n(),t(),{fn:C}=__STORYBOOK_MODULE_TEST__,w=i.meta({title:`Actions/Menus/MenuTrigger`,component:h,parameters:{layout:`centered`},args:{onOpenChange:C(),children:void 0},argTypes:{...b,children:{control:!1,description:`The trigger element followed by a Popover containing a Menu`},trigger:{control:`select`,options:[`press`,`longPress`],description:`The trigger type for opening the menu.`,table:{defaultValue:{summary:`"press"`}}}}}),T=w.story({render:e=>(0,S.jsxs)(h,{...e,children:[(0,S.jsxs)(d,{children:[`Open Me`,(0,S.jsx)(s,{icon:`arrow_drop_down`})]},`button`),(0,S.jsx)(y,{placement:`bottom left`,children:(0,S.jsxs)(_,{children:[(0,S.jsx)(p,{onAction:()=>alert(`Item 1`),children:`Item 1`}),(0,S.jsx)(p,{onAction:()=>alert(`Item 2`),children:`Item 2`}),(0,S.jsx)(p,{onAction:()=>alert(`Item 3`),children:`Item 3`})]})},`popover`)]})}),E=w.story({render:e=>(0,S.jsxs)(h,{...e,children:[(0,S.jsx)(l,{icon:`arrow_drop_down`,"aria-label":`Open menu`},`button`),(0,S.jsx)(y,{placement:`bottom left`,children:(0,S.jsxs)(_,{children:[(0,S.jsx)(p,{onAction:()=>alert(`Item 1`),children:`Item 1`}),(0,S.jsx)(p,{onAction:()=>alert(`Item 2`),children:`Item 2`}),(0,S.jsx)(p,{onAction:()=>alert(`Item 3`),children:`Item 3`})]})},`popover`)]})}),D=[`Primary`,`IconButtonTrigger`],T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...E.input.parameters?.docs?.source}}}})))()}O();export{E as IconButtonTrigger,T as Primary,D as __namedExportsOrder};