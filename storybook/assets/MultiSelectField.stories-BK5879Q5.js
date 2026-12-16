import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{E as t,S as n,St as r,n as i,r as a,x as o}from"./iframe-DUNBFU4O.js";import{n as s,t as c}from"./MaterialIcon.component-B3GhWlie.js";import{n as l,t as u}from"./Button.component-CFPVkTwx.js";import{a as d,t as f}from"./Collection-CBcD_V8_.js";import{n as p,t as m}from"./Popover.component-ISvFoH-W.js";import{n as h,t as g}from"./Label.component-C9drc73B.js";import{n as _,t as v}from"./Message.component-Bl1FM7re.js";import{n as y,t as b}from"./ErrorMessage.component-DuBzRW-F.js";import{n as x,t as S}from"./ListBox.component-CSwBMKhG.js";import{n as C,t as w}from"./MultiSelectField.component-CIoU8N1L.js";var T,E,D,O;function k(){return(k=e((()=>{i(),C(),n(),h(),_(),p(),x(),y(),d(),l(),s(),T=r(),E=a.meta({title:`Fields/MultiSelectField`,component:w,parameters:{layout:`centered`,cssprops:{dropdown:o,listbox:t}},args:{children:void 0},argTypes:{size:{table:{defaultValue:{summary:`"medium"`}}},selectedKeys:{control:`multi-select`,description:`Control the value of the selected keys in a controlled component`,options:[`1`,`2`,`3`]},defaultSelectedKeys:{control:!1,description:`Control the value of the selected keys in an uncontrolled component`},children:{control:!1},isOpen:{control:`boolean`,description:`Control the open state of the menu`},defaultOpen:{control:`boolean`,description:`Control the initial state of the menu`},onOpenChange:{control:!1,action:`onOpenChange`,description:`Callback for when the menu is opened or closed`,table:{category:`Events`}},onSelectionChange:{action:`onSelectionChange`,control:!1,description:`Callback for when the selection changes`,table:{category:`Events`}}}}),D=E.story({render:e=>(0,T.jsxs)(w,{...e,children:[(0,T.jsx)(g,{children:`Select an item`}),(0,T.jsx)(v,{children:`Choose an item from the list`}),(0,T.jsxs)(u,{variant:`dropdown`,children:[`Select Items`,(0,T.jsx)(c,{icon:`arrow_drop_down`,style:{marginLeft:`auto`}})]}),(0,T.jsx)(m,{children:(0,T.jsxs)(S,{children:[(0,T.jsx)(f,{id:`1`,children:`Item 1`}),(0,T.jsx)(f,{id:`2`,children:`Item 2`}),(0,T.jsx)(f,{id:`3`,children:`Item 3`})]})}),(0,T.jsx)(b,{children:`Something went wrong`})]})}),O=[`Default`],D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <MultiSelectField {...args}>
      <Label>Select an item</Label>
      <Message>Choose an item from the list</Message>
      <Button variant="dropdown">
        Select Items
        <MaterialIcon icon="arrow_drop_down" style={{ marginLeft: "auto" }} />
      </Button>
      <Popover>
        <ListBox>
          <Item id="1">Item 1</Item>
          <Item id="2">Item 2</Item>
          <Item id="3">Item 3</Item>
        </ListBox>
      </Popover>
      <ErrorMessage>Something went wrong</ErrorMessage>
    </MultiSelectField>
  ),
})`,...D.input.parameters?.docs?.source}}}})))()}k();export{D as Default,O as __namedExportsOrder};