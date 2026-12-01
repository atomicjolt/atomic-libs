import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{d as t,f as n,g as r,lt as i,o as a}from"./iframe-D2iqttqn.js";import{n as o,t as s}from"./MaterialIcon.component-C8BI1JCr.js";import{n as c,t as l}from"./Button.component-B3twPqUc.js";import{n as u,t as d}from"./Popover.component-D-BvT5oO.js";import{a as f,r as p,t as m}from"./Collection-DJ7gRSif.js";import{n as h,t as g}from"./SelectField.component-CN7k7Gaf.js";import{n as _,t as v}from"./ListBox.component-B0XLR5eq.js";import{n as y,t as b}from"./Label.component-DRY95s-c.js";import{n as x,t as S}from"./Message.component-ClrbmHG0.js";import{n as C,t as w}from"./ErrorMessage.component-CkRqwFyp.js";import{a as T,s as E,w as D,y as O}from"./helpers-wzDJOMcT.js";var k,A,j,M,N,P;function F(){return(F=e((()=>{D(),n(),y(),u(),_(),C(),x(),c(),f(),o(),h(),k=i(),{fn:A}=__STORYBOOK_MODULE_TEST__,j={title:`Fields/SelectField`,component:g,parameters:{layout:`centered`,cssprops:{dropdown:t,listbox:r,button:a}},argTypes:{...T,...O,...E,size:{table:{defaultValue:{summary:`"medium"`}}},selectedKey:{control:`select`,description:`Control the value of the selected key in a controlled component`,options:[`1`,`2`,`3`,null]},defaultSelectedKey:{control:!1,description:`Control the value of the selected key in an uncontrolled component`},children:{control:!1},isOpen:{control:`boolean`,description:`Control the open state of the menu`},defaultOpen:{control:`boolean`,description:`Control the initial state of the menu`},onOpenChange:{control:!1,action:`onOpenChange`,description:`Callback for when the menu is opened or closed`,table:{category:`Events`}},onSelectionChange:{action:`onSelectionChange`,control:!1,description:`Callback for when the selection changes`,table:{category:`Events`}}}},M={args:{onSelectionChange:A(),onOpenChange:A(),children:[(0,k.jsx)(b,{children:`Select an item`},`label`),(0,k.jsx)(S,{children:`Choose an item from the list`},`message`),(0,k.jsxs)(l,{variant:`dropdown`,children:[(0,k.jsx)(g.Value,{placeholder:`Select an option`}),(0,k.jsx)(s,{icon:`arrow_drop_down`,style:{marginLeft:`auto`}})]},`button`),(0,k.jsx)(d,{children:(0,k.jsxs)(v,{children:[(0,k.jsx)(m,{id:`1`,children:`Item 1`}),(0,k.jsx)(m,{id:`2`,children:`Item 2`}),(0,k.jsx)(m,{id:`3`,children:`Item 3`})]})},`popover`),(0,k.jsx)(w,{children:`Something went wrong`},`error`)]}},N={args:{...M.args,children:[(0,k.jsx)(b,{children:`Select an item`},`label`),(0,k.jsx)(S,{children:`Choose an item from the list`},`message`),(0,k.jsxs)(l,{variant:`dropdown`,children:[(0,k.jsx)(g.Value,{placeholder:`Select an option`}),(0,k.jsx)(s,{icon:`arrow_drop_down`,style:{marginLeft:`auto`}})]},`button`),(0,k.jsx)(d,{children:(0,k.jsxs)(v,{children:[(0,k.jsxs)(p,{title:`Section 1`,children:[(0,k.jsx)(m,{id:`1`,children:`Item 1`}),(0,k.jsx)(m,{id:`2`,children:`Item 2`})]}),(0,k.jsxs)(p,{title:`Section 2`,children:[(0,k.jsx)(m,{id:`3`,children:`Item 3`}),(0,k.jsx)(m,{id:`4`,children:`Item 4`})]})]})},`popover`)]}},P=[`Primary`,`WithSections`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    onSelectionChange: fn(),
    onOpenChange: fn(),
    children: [<Label key="label">Select an item</Label>, <Message key="message">Choose an item from the list</Message>, <Button key="button" variant="dropdown">
        <SelectField.Value placeholder="Select an option" />
        <MaterialIcon icon="arrow_drop_down" style={{
        marginLeft: "auto"
      }} />
      </Button>, <Popover key="popover">
        <ListBox>
          <Item id="1">Item 1</Item>
          <Item id="2">Item 2</Item>
          <Item id="3">Item 3</Item>
        </ListBox>
      </Popover>, <ErrorMessage key="error">Something went wrong</ErrorMessage>]
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: [<Label key="label">Select an item</Label>, <Message key="message">Choose an item from the list</Message>, <Button key="button" variant="dropdown">
        <SelectField.Value placeholder="Select an option" />
        <MaterialIcon icon="arrow_drop_down" style={{
        marginLeft: "auto"
      }} />
      </Button>, <Popover key="popover">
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
      </Popover>]
  }
}`,...N.parameters?.docs?.source}}}})))()}F();export{M as Primary,N as WithSections,P as __namedExportsOrder,j as default};