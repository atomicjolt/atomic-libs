import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,Ct as n,E as r,S as i,Vt as a,g as o,n as s,r as c,x as l}from"./iframe-ByPTNf3W.js";import{n as u,t as d}from"./MaterialIcon.component-D8afz2Pk.js";import{n as f,t as p}from"./Button.component-DINx5hOR.js";import{n as m,t as h}from"./Popover.component-CifIThkv.js";import{a as g,r as _,t as v}from"./Collection-CfjOUhp9.js";import{n as y,t as b}from"./SelectField.component-By42Y5aU.js";import{n as x,t as S}from"./ListBox.component-SImWmnpY.js";import{n as C,t as w}from"./Label.component-Dt1lUqz6.js";import{n as T,t as E}from"./Message.component-BDh3tx5F.js";import{n as D,t as O}from"./ErrorMessage.component-NGnIbKYx.js";import{C as k,a as A,s as j,v as M}from"./helpers-tmyCuEzF.js";var N,P,F,I,L,R;function z(){return(z=e((()=>{t(),s(),k(),i(),C(),m(),x(),D(),T(),f(),g(),u(),y(),N=n(),a(),{fn:P}=__STORYBOOK_MODULE_TEST__,F=c.meta({title:`Fields/SelectField`,component:b,parameters:{layout:`centered`,cssprops:{dropdown:l,listbox:r,button:o}},args:{children:void 0},argTypes:{...A,...M,...j,size:{table:{defaultValue:{summary:`"medium"`}}},selectedKey:{control:`select`,description:`Control the value of the selected key in a controlled component`,options:[`1`,`2`,`3`,null]},defaultSelectedKey:{control:!1,description:`Control the value of the selected key in an uncontrolled component`},children:{control:!1},isOpen:{control:`boolean`,description:`Control the open state of the menu`},defaultOpen:{control:`boolean`,description:`Control the initial state of the menu`},onOpenChange:{control:!1,action:`onOpenChange`,description:`Callback for when the menu is opened or closed`,table:{category:`Events`}},onSelectionChange:{action:`onSelectionChange`,control:!1,description:`Callback for when the selection changes`,table:{category:`Events`}}}}),I=F.story({render:e=>(0,N.jsxs)(b,{...e,children:[(0,N.jsx)(w,{children:`Select an item`}),(0,N.jsx)(E,{children:`Choose an item from the list`}),(0,N.jsxs)(p,{variant:`dropdown`,children:[(0,N.jsx)(b.Value,{placeholder:`Select an option`}),(0,N.jsx)(d,{icon:`arrow_drop_down`,style:{marginLeft:`auto`}})]}),(0,N.jsx)(h,{children:(0,N.jsxs)(S,{children:[(0,N.jsx)(v,{id:`1`,children:`Item 1`}),(0,N.jsx)(v,{id:`2`,children:`Item 2`}),(0,N.jsx)(v,{id:`3`,children:`Item 3`})]})}),(0,N.jsx)(O,{children:`Something went wrong`})]}),args:{onSelectionChange:P(),onOpenChange:P()}}),L=F.story({render:e=>(0,N.jsxs)(b,{...e,children:[(0,N.jsx)(w,{children:`Select an item`}),(0,N.jsx)(E,{children:`Choose an item from the list`}),(0,N.jsxs)(p,{variant:`dropdown`,children:[(0,N.jsx)(b.Value,{placeholder:`Select an option`}),(0,N.jsx)(d,{icon:`arrow_drop_down`,style:{marginLeft:`auto`}})]}),(0,N.jsx)(h,{children:(0,N.jsxs)(S,{children:[(0,N.jsxs)(_,{title:`Section 1`,children:[(0,N.jsx)(v,{id:`1`,children:`Item 1`}),(0,N.jsx)(v,{id:`2`,children:`Item 2`})]}),(0,N.jsxs)(_,{title:`Section 2`,children:[(0,N.jsx)(v,{id:`3`,children:`Item 3`}),(0,N.jsx)(v,{id:`4`,children:`Item 4`})]})]})})]}),args:{...I.input.args}}),R=[`Primary`,`WithSections`],I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...I.input.parameters?.docs?.source}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...L.input.parameters?.docs?.source}}}})))()}z();export{I as Primary,L as WithSections,R as __namedExportsOrder};