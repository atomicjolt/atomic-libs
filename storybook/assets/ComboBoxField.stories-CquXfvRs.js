import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,St as n,n as r,r as i,zt as a}from"./iframe-DXHPnTil.js";import{n as o,t as s}from"./IconButton.component-BKE3W_tE.js";import{a as c,t as l}from"./Collection-CosBqM1Q.js";import{n as u,t as d}from"./ComboBoxField.component-sszLTYAi.js";import{n as f,t as p}from"./Popover.component-BqagO97d.js";import{n as m,t as h}from"./Label.component-gWDy5FoX.js";import{n as g,t as _}from"./Message.component-CR-KQ3zK.js";import{n as v,t as y}from"./ErrorMessage.component-DCcW-3Vl.js";import{n as b,t as x}from"./Input.component-CUzIANPn.js";import{n as S,t as C}from"./ComboInput.component-Bb9rogIB.js";import{n as w,t as T}from"./ListBox.component-DEGjD0LD.js";var E,D,O,k,A,j;function M(){return(M=e((()=>{a(),r(),u(),m(),b(),S(),o(),f(),w(),c(),g(),v(),E=n(),t(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=i.meta({title:`Fields/ComboBoxField`,component:d,parameters:{layout:`centered`},argTypes:{size:{table:{defaultValue:{summary:`"medium"`}}},selectedKey:{control:`select`,options:[`item1`,`item2`,`item3`,`item4`,`item5`],description:`Key of the selected item (controlled).`,table:{category:`Selection`}},defaultSelectedKey:{control:`select`,options:[`item1`,`item2`,`item3`,`item4`,`item5`],description:`Key of the initially selected item (uncontrolled).`,table:{category:`Selection`}},menuTrigger:{control:`select`,options:[`input`,`focus`,`manual`]}}}),k=O.story({render:e=>(0,E.jsxs)(d,{...e,children:[(0,E.jsx)(h,{children:`Label`}),(0,E.jsx)(_,{children:`Message`}),(0,E.jsx)(x,{}),(0,E.jsx)(y,{children:`Error`}),(0,E.jsx)(p,{children:(0,E.jsxs)(T,{children:[(0,E.jsx)(l,{id:`item1`,children:`Item 1`}),(0,E.jsx)(l,{id:`item2`,children:`Item 2`}),(0,E.jsx)(l,{id:`item3`,children:`Item 3`}),(0,E.jsx)(l,{id:`item4`,children:`Item 4`}),(0,E.jsx)(l,{id:`item5`,children:`Item 5`})]})})]}),args:{onInputChange:D(),onOpenChange:D(),onSelectionChange:D(),menuTrigger:`focus`}}),A=O.story({render:e=>(0,E.jsxs)(d,{...e,children:[(0,E.jsx)(h,{children:`Label`}),(0,E.jsxs)(C,{children:[(0,E.jsx)(x,{}),(0,E.jsx)(s,{icon:`arrow_drop_down`,variant:`ghost`})]}),(0,E.jsx)(p,{children:(0,E.jsxs)(T,{children:[(0,E.jsx)(l,{id:`item1`,children:`Item 1`}),(0,E.jsx)(l,{id:`item2`,children:`Item 2`}),(0,E.jsx)(l,{id:`item3`,children:`Item 3`}),(0,E.jsx)(l,{id:`item4`,children:`Item 4`}),(0,E.jsx)(l,{id:`item5`,children:`Item 5`})]})})]}),args:{...k.input.args,menuTrigger:`input`}}),j=[`Primary`,`WithTriggerButton`],k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...k.input.parameters?.docs?.source}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...A.input.parameters?.docs?.source}}}})))()}M();export{k as Primary,A as WithTriggerButton,j as __namedExportsOrder};