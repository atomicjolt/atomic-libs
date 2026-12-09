import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,E as n,S as r,n as i,r as a,x as o}from"./iframe-okUocIUP.js";import{n as s,t as c}from"./MaterialIcon.component-BvxIikYT.js";import{n as l,t as u}from"./Button.component-Bt-tkC4C.js";import{n as d,t as f}from"./Popover.component-BozkRZ2V.js";import{a as p,t as m}from"./Collection-BKq7I9QH.js";import{n as h,t as g}from"./ListBox.component-DYpqSHzv.js";import{n as _,t as v}from"./Label.component-o6HjDE1v.js";import{n as y,t as b}from"./Message.component-ByZr3GFB.js";import{n as x,t as S}from"./ErrorMessage.component-CMTPM-qL.js";import{n as C,t as w}from"./MultiSelectField.component-BgRqp6vv.js";import{C as T,a as E}from"./helpers-BK-3Suyw.js";var D,O,k,A;function j(){return(j=e((()=>{i(),T(),C(),r(),_(),y(),d(),h(),x(),p(),l(),s(),D=t(),O=a.meta({title:`Fields/MultiSelectField`,component:w,parameters:{layout:`centered`,cssprops:{dropdown:o,listbox:n}},args:{children:void 0},argTypes:{...E,size:{table:{defaultValue:{summary:`"medium"`}}},selectedKeys:{control:`multi-select`,description:`Control the value of the selected keys in a controlled component`,options:[`1`,`2`,`3`]},defaultSelectedKeys:{control:!1,description:`Control the value of the selected keys in an uncontrolled component`},children:{control:!1},isOpen:{control:`boolean`,description:`Control the open state of the menu`},defaultOpen:{control:`boolean`,description:`Control the initial state of the menu`},onOpenChange:{control:!1,action:`onOpenChange`,description:`Callback for when the menu is opened or closed`,table:{category:`Events`}},onSelectionChange:{action:`onSelectionChange`,control:!1,description:`Callback for when the selection changes`,table:{category:`Events`}}}}),k=O.story({render:e=>(0,D.jsxs)(w,{...e,children:[(0,D.jsx)(v,{children:`Select an item`}),(0,D.jsx)(b,{children:`Choose an item from the list`}),(0,D.jsxs)(u,{variant:`dropdown`,children:[`Select Items`,(0,D.jsx)(c,{icon:`arrow_drop_down`,style:{marginLeft:`auto`}})]}),(0,D.jsx)(f,{children:(0,D.jsxs)(g,{children:[(0,D.jsx)(m,{id:`1`,children:`Item 1`}),(0,D.jsx)(m,{id:`2`,children:`Item 2`}),(0,D.jsx)(m,{id:`3`,children:`Item 3`})]})}),(0,D.jsx)(S,{children:`Something went wrong`})]})}),A=[`Default`],k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...k.input.parameters?.docs?.source}}}})))()}j();export{k as Default,A as __namedExportsOrder};