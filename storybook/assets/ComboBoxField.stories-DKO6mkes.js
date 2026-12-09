import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,Ct as n,Vt as r,n as i,r as a}from"./iframe-FIEQ12dw.js";import{n as o,t as s}from"./IconButton.component-An37XzfB.js";import{n as c,t as l}from"./Popover.component-CtghqIQe.js";import{a as u,t as d}from"./Collection-Bf_anjs9.js";import{n as f,t as p}from"./ComboBoxField.component-LpFg9fQ0.js";import{n as m,t as h}from"./ListBox.component-BSUeM9fg.js";import{n as g,t as _}from"./Label.component-BYBSMa8v.js";import{n as v,t as y}from"./Message.component-sLBXQXos.js";import{n as b,t as x}from"./ErrorMessage.component-Ce_86Pn0.js";import{n as S,t as C}from"./Input.component-CeQJE-7C.js";import{n as w,t as T}from"./ComboInput.component-D6GNI2em.js";import{C as E,a as D,u as O,v as k}from"./helpers-B5OrYhd_.js";var A,j,M,N,P,F;function I(){return(I=e((()=>{t(),i(),f(),g(),S(),w(),o(),c(),m(),u(),v(),b(),E(),A=n(),r(),{fn:j}=__STORYBOOK_MODULE_TEST__,M=a.meta({title:`Fields/ComboBoxField`,component:p,parameters:{layout:`centered`},argTypes:{...D,...O,...k,size:{table:{defaultValue:{summary:`"medium"`}}},selectedKey:{control:`select`,options:[`item1`,`item2`,`item3`,`item4`,`item5`],description:`Key of the selected item (controlled).`,table:{category:`Selection`}},defaultSelectedKey:{control:`select`,options:[`item1`,`item2`,`item3`,`item4`,`item5`],description:`Key of the initially selected item (uncontrolled).`,table:{category:`Selection`}},menuTrigger:{control:`select`,options:[`input`,`focus`,`manual`]}}}),N=M.story({render:e=>(0,A.jsxs)(p,{...e,children:[(0,A.jsx)(_,{children:`Label`}),(0,A.jsx)(y,{children:`Message`}),(0,A.jsx)(C,{}),(0,A.jsx)(x,{children:`Error`}),(0,A.jsx)(l,{children:(0,A.jsxs)(h,{children:[(0,A.jsx)(d,{id:`item1`,children:`Item 1`}),(0,A.jsx)(d,{id:`item2`,children:`Item 2`}),(0,A.jsx)(d,{id:`item3`,children:`Item 3`}),(0,A.jsx)(d,{id:`item4`,children:`Item 4`}),(0,A.jsx)(d,{id:`item5`,children:`Item 5`})]})})]}),args:{onInputChange:j(),onOpenChange:j(),onSelectionChange:j(),menuTrigger:`focus`}}),P=M.story({render:e=>(0,A.jsxs)(p,{...e,children:[(0,A.jsx)(_,{children:`Label`}),(0,A.jsxs)(T,{children:[(0,A.jsx)(C,{}),(0,A.jsx)(s,{icon:`arrow_drop_down`,variant:`ghost`})]}),(0,A.jsx)(l,{children:(0,A.jsxs)(h,{children:[(0,A.jsx)(d,{id:`item1`,children:`Item 1`}),(0,A.jsx)(d,{id:`item2`,children:`Item 2`}),(0,A.jsx)(d,{id:`item3`,children:`Item 3`}),(0,A.jsx)(d,{id:`item4`,children:`Item 4`}),(0,A.jsx)(d,{id:`item5`,children:`Item 5`})]})})]}),args:{...N.input.args,menuTrigger:`input`}}),F=[`Primary`,`WithTriggerButton`],N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ComboBoxField {...args}>
      <Label>Label</Label>
      <Message>Message</Message>
      <Input />
      <ErrorMessage>Error</ErrorMessage>
      <Popover>
        <ListBox>
          <Item id="item1">Item 1</Item>
          <Item id="item2">Item 2</Item>
          <Item id="item3">Item 3</Item>
          <Item id="item4">Item 4</Item>
          <Item id="item5">Item 5</Item>
        </ListBox>
      </Popover>
    </ComboBoxField>
  ),
  args: {
    onInputChange: fn(),
    onOpenChange: fn(),
    onSelectionChange: fn(),
    menuTrigger: "focus",
  },
})`,...N.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ComboBoxField {...args}>
      <Label>Label</Label>
      <ComboInput>
        <Input />
        <IconButton icon="arrow_drop_down" variant="ghost" />
      </ComboInput>
      <Popover>
        <ListBox>
          <Item id="item1">Item 1</Item>
          <Item id="item2">Item 2</Item>
          <Item id="item3">Item 3</Item>
          <Item id="item4">Item 4</Item>
          <Item id="item5">Item 5</Item>
        </ListBox>
      </Popover>
    </ComboBoxField>
  ),
  args: {
    ...Primary.input.args,
    menuTrigger: "input",
  },
})`,...P.input.parameters?.docs?.source}}}})))()}I();export{N as Primary,P as WithTriggerButton,F as __namedExportsOrder};