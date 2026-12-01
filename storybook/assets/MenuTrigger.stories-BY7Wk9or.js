import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-CiBAhhf8.js";import{n,t as r}from"./MaterialIcon.component-DGmmSm6q.js";import{n as i,t as a}from"./IconButton.component-CmN7rcok.js";import{n as o,t as s}from"./Button.component-CGXtizLT.js";import{n as c,t as l}from"./Popover.component-BCwVv1h3.js";import{a as u,t as d}from"./Collection-lcynHRzc.js";import{n as f,t as p}from"./MenuTrigger-I7X1xWr7.js";import{n as m,t as h}from"./Menu.component-04UPi8HQ.js";import{h as g,w as _}from"./helpers-D6SWD13x.js";var v,y,b,x,S;function C(){return(C=e((()=>{m(),f(),o(),i(),n(),c(),_(),u(),v=t(),y={title:`Actions/Menus/MenuTrigger`,component:p,parameters:{layout:`centered`},argTypes:{...g,children:{control:!1,description:`The trigger element followed by a Popover containing a Menu`},trigger:{control:`select`,options:[`press`,`longPress`],description:`The trigger type for opening the menu.`,table:{defaultValue:{summary:`"press"`}}}}},b={args:{children:[(0,v.jsxs)(s,{children:[`Open Me`,(0,v.jsx)(r,{icon:`arrow_drop_down`})]},`button`),(0,v.jsx)(l,{placement:`bottom left`,children:(0,v.jsxs)(h,{children:[(0,v.jsx)(d,{onAction:()=>alert(`Item 1`),children:`Item 1`}),(0,v.jsx)(d,{onAction:()=>alert(`Item 2`),children:`Item 2`}),(0,v.jsx)(d,{onAction:()=>alert(`Item 3`),children:`Item 3`})]})},`popover`)]}},x={args:{children:[(0,v.jsx)(a,{icon:`arrow_drop_down`,"aria-label":`Open menu`},`button`),(0,v.jsx)(l,{placement:`bottom left`,children:(0,v.jsxs)(h,{children:[(0,v.jsx)(d,{onAction:()=>alert(`Item 1`),children:`Item 1`}),(0,v.jsx)(d,{onAction:()=>alert(`Item 2`),children:`Item 2`}),(0,v.jsx)(d,{onAction:()=>alert(`Item 3`),children:`Item 3`})]})},`popover`)]}},S=[`Primary`,`IconButtonTrigger`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Button key="button">
        Open Me
        <MaterialIcon icon="arrow_drop_down" />
      </Button>, <Popover placement="bottom left" key="popover">
        <Menu>
          <Item onAction={() => alert("Item 1")}>Item 1</Item>
          <Item onAction={() => alert("Item 2")}>Item 2</Item>
          <Item onAction={() => alert("Item 3")}>Item 3</Item>
        </Menu>
      </Popover>]
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<IconButton key="button" icon="arrow_drop_down" aria-label="Open menu" />, <Popover placement="bottom left" key="popover">
        <Menu>
          <Item onAction={() => alert("Item 1")}>Item 1</Item>
          <Item onAction={() => alert("Item 2")}>Item 2</Item>
          <Item onAction={() => alert("Item 3")}>Item 3</Item>
        </Menu>
      </Popover>]
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as IconButtonTrigger,b as Primary,S as __namedExportsOrder,y as default};