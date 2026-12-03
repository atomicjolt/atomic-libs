import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ot as t,dt as n,kt as r,n as i,r as a}from"./iframe-C6lAKzM7.js";import{n as o,t as s}from"./IconButton.component-B2jAlznL.js";import{n as c,t as l}from"./Popover.component-DqxPjkd5.js";import{a as u,t as d}from"./Collection-DfiICo38.js";import{n as f,t as p}from"./ComboBoxField.component-BiI-d5Yr.js";import{n as m,t as h}from"./ListBox.component-C0izQeH6.js";import{n as g,t as _}from"./Label.component-DwnVbu0j.js";import{n as v,t as y}from"./Message.component-CmpHmzOA.js";import{n as b,t as x}from"./ErrorMessage.component-CWPVeq3I.js";import{n as S,t as C}from"./Input.component-D4H-ED5X.js";import{n as w,t as T}from"./ComboInput.component-DnBgJyj8.js";import{C as E,a as D,u as O,v as k}from"./helpers-CFTmSY9M.js";var A,j,M,N,P,F;function I(){return(I=e((()=>{t(),i(),f(),g(),S(),w(),o(),c(),m(),u(),v(),b(),E(),A=n(),r(),{fn:j}=__STORYBOOK_MODULE_TEST__,M=a.meta({title:`Fields/ComboBoxField`,component:p,parameters:{layout:`centered`},argTypes:{...D,...O,...k,size:{table:{defaultValue:{summary:`"medium"`}}},selectedKey:{control:`select`,options:[`item1`,`item2`,`item3`,`item4`,`item5`],description:`Key of the selected item (controlled).`,table:{category:`Selection`}},defaultSelectedKey:{control:`select`,options:[`item1`,`item2`,`item3`,`item4`,`item5`],description:`Key of the initially selected item (uncontrolled).`,table:{category:`Selection`}},menuTrigger:{control:`select`,options:[`input`,`focus`,`manual`]}}}),N=M.story({render:e=>(0,A.jsxs)(p,{...e,children:[(0,A.jsx)(_,{children:`Label`}),(0,A.jsx)(y,{children:`Message`}),(0,A.jsx)(C,{}),(0,A.jsx)(x,{children:`Error`}),(0,A.jsx)(l,{children:(0,A.jsxs)(h,{children:[(0,A.jsx)(d,{children:`Item 1`},`item1`),(0,A.jsx)(d,{children:`Item 2`},`item2`),(0,A.jsx)(d,{children:`Item 3`},`item3`),(0,A.jsx)(d,{children:`Item 4`},`item4`),(0,A.jsx)(d,{children:`Item 5`},`item5`)]})})]}),args:{onInputChange:j(),onOpenChange:j(),onSelectionChange:j(),menuTrigger:`focus`}}),P=M.story({render:e=>(0,A.jsxs)(p,{...e,children:[(0,A.jsx)(_,{children:`Label`}),(0,A.jsxs)(T,{children:[(0,A.jsx)(C,{}),(0,A.jsx)(s,{icon:`arrow_drop_down`,variant:`ghost`})]}),(0,A.jsx)(l,{children:(0,A.jsxs)(h,{children:[(0,A.jsx)(d,{children:`Item 1`},`item1`),(0,A.jsx)(d,{children:`Item 2`},`item2`),(0,A.jsx)(d,{children:`Item 3`},`item3`),(0,A.jsx)(d,{children:`Item 4`},`item4`),(0,A.jsx)(d,{children:`Item 5`},`item5`)]})})]}),args:{...N.input.args,menuTrigger:`input`}}),F=[`Primary`,`WithTriggerButton`],N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ComboBoxField {...args}>
      <Label>Label</Label>
      <Message>Message</Message>
      <Input />
      <ErrorMessage>Error</ErrorMessage>
      <Popover>
        <ListBox>
          <Item key="item1">Item 1</Item>
          <Item key="item2">Item 2</Item>
          <Item key="item3">Item 3</Item>
          <Item key="item4">Item 4</Item>
          <Item key="item5">Item 5</Item>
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
          <Item key="item1">Item 1</Item>
          <Item key="item2">Item 2</Item>
          <Item key="item3">Item 3</Item>
          <Item key="item4">Item 4</Item>
          <Item key="item5">Item 5</Item>
        </ListBox>
      </Popover>
    </ComboBoxField>
  ),
  args: {
    ...Primary.input.args,
    menuTrigger: "input",
  },
})`,...P.input.parameters?.docs?.source}}}})))()}I();export{N as Primary,P as WithTriggerButton,F as __namedExportsOrder};