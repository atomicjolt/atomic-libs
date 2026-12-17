import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,E as n,S as r,St as i,g as a,n as o,r as s,x as c,zt as l}from"./iframe-DXHPnTil.js";import{n as u,t as d}from"./MaterialIcon.component-B2n-4qQ7.js";import{n as f,t as p}from"./Button.component-DewGRuew.js";import{a as m,r as h,t as g}from"./Collection-CosBqM1Q.js";import{n as _,t as v}from"./SelectField.component-DD0UoYRP.js";import{n as y,t as b}from"./Popover.component-BqagO97d.js";import{n as x,t as S}from"./Label.component-gWDy5FoX.js";import{n as C,t as w}from"./Message.component-CR-KQ3zK.js";import{n as T,t as E}from"./ErrorMessage.component-DCcW-3Vl.js";import{n as D,t as O}from"./ListBox.component-DEGjD0LD.js";var k,A,j,M,N,P;function F(){return(F=e((()=>{l(),o(),r(),x(),y(),D(),T(),C(),f(),m(),u(),_(),k=i(),t(),{fn:A}=__STORYBOOK_MODULE_TEST__,j=s.meta({title:`Fields/SelectField`,component:v,parameters:{layout:`centered`,cssprops:{dropdown:c,listbox:n,button:a}},args:{onFocus:A(),onBlur:A(),onFocusChange:A(),children:void 0},argTypes:{size:{table:{defaultValue:{summary:`"medium"`}}},selectedKey:{control:`select`,description:`Control the value of the selected key in a controlled component`,options:[`1`,`2`,`3`,null]},defaultSelectedKey:{control:!1,description:`Control the value of the selected key in an uncontrolled component`},children:{control:!1},isOpen:{control:`boolean`,description:`Control the open state of the menu`},defaultOpen:{control:`boolean`,description:`Control the initial state of the menu`},onOpenChange:{control:!1,action:`onOpenChange`,description:`Callback for when the menu is opened or closed`,table:{category:`Events`}},onSelectionChange:{action:`onSelectionChange`,control:!1,description:`Callback for when the selection changes`,table:{category:`Events`}}}}),M=j.story({render:e=>(0,k.jsxs)(v,{...e,children:[(0,k.jsx)(S,{children:`Select an item`}),(0,k.jsx)(w,{children:`Choose an item from the list`}),(0,k.jsxs)(p,{variant:`dropdown`,children:[(0,k.jsx)(v.Value,{placeholder:`Select an option`}),(0,k.jsx)(d,{icon:`arrow_drop_down`,style:{marginLeft:`auto`}})]}),(0,k.jsx)(b,{children:(0,k.jsxs)(O,{children:[(0,k.jsx)(g,{id:`1`,children:`Item 1`}),(0,k.jsx)(g,{id:`2`,children:`Item 2`}),(0,k.jsx)(g,{id:`3`,children:`Item 3`})]})}),(0,k.jsx)(E,{children:`Something went wrong`})]}),args:{onSelectionChange:A(),onOpenChange:A()}}),N=j.story({render:e=>(0,k.jsxs)(v,{...e,children:[(0,k.jsx)(S,{children:`Select an item`}),(0,k.jsx)(w,{children:`Choose an item from the list`}),(0,k.jsxs)(p,{variant:`dropdown`,children:[(0,k.jsx)(v.Value,{placeholder:`Select an option`}),(0,k.jsx)(d,{icon:`arrow_drop_down`,style:{marginLeft:`auto`}})]}),(0,k.jsx)(b,{children:(0,k.jsxs)(O,{children:[(0,k.jsxs)(h,{title:`Section 1`,children:[(0,k.jsx)(g,{id:`1`,children:`Item 1`}),(0,k.jsx)(g,{id:`2`,children:`Item 2`})]}),(0,k.jsxs)(h,{title:`Section 2`,children:[(0,k.jsx)(g,{id:`3`,children:`Item 3`}),(0,k.jsx)(g,{id:`4`,children:`Item 4`})]})]})})]}),args:{...M.input.args}}),P=[`Primary`,`WithSections`],M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <SelectField {...args}>
      <Label>Select an item</Label>
      <Message>Choose an item from the list</Message>
      <Button variant="dropdown">
        <SelectField.Value placeholder="Select an option" />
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
    </SelectField>
  ),
  args: {
    onSelectionChange: fn(),
    onOpenChange: fn(),
  },
})`,...M.input.parameters?.docs?.source}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <SelectField {...args}>
      <Label>Select an item</Label>
      <Message>Choose an item from the list</Message>
      <Button variant="dropdown">
        <SelectField.Value placeholder="Select an option" />
        <MaterialIcon icon="arrow_drop_down" style={{ marginLeft: "auto" }} />
      </Button>
      <Popover>
        <ListBox>
          <Section title="Section 1">
            <Item id="1">Item 1</Item>
            <Item id="2">Item 2</Item>
          </Section>
          <Section title="Section 2">
            <Item id="3">Item 3</Item>
            <Item id="4">Item 4</Item>
          </Section>
        </ListBox>
      </Popover>
    </SelectField>
  ),
  args: {
    ...Primary.input.args,
  },
})`,...N.input.parameters?.docs?.source}}}})))()}F();export{M as Primary,N as WithSections,P as __namedExportsOrder};