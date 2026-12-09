import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,E as n,S as r,g as i,n as a,r as o,x as s}from"./iframe-FIEQ12dw.js";import{n as c,t as l}from"./MaterialIcon.component-NQgr_XAb.js";import{n as u,t as d}from"./Flex.component-DjRwL3vi.js";import{a as f,r as p,t as m}from"./Collection-Bf_anjs9.js";import{n as h,t as g}from"./CustomSelect.component-DQdyYZg1.js";import{C as _,c as v,u as y}from"./helpers-B5OrYhd_.js";var b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{a(),_(),h(),f(),r(),c(),u(),b=t(),x=o.meta({title:`Inputs/Selection/CustomSelect`,component:g,subcomponents:{Item:m,Section:p},parameters:{layout:`centered`,cssprops:{dropdown:s,listbox:n,button:i}},args:{children:void 0},argTypes:{...v,...y,variant:{control:`select`,options:[`default`,`floating`,`ghost`],table:{defaultValue:{summary:`"default"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},maxHeight:{table:{defaultValue:{summary:`300`}}},dropdownPlacement:{table:{defaultValue:{summary:`"bottom start"`}}},placeholder:{...v.placeholder,table:{...v.placeholder.table,defaultValue:{summary:`"Select an option" (localized)`}}},selectedKey:{control:`select`,description:`Control the value of the selected key in a controlled component`,options:[`val1`,`val2`,`val3`,null]},defaultSelectedKey:{control:!1,description:`Control the value of the selected key in an uncontrolled component`},children:{control:!1},isOpen:{control:`boolean`,description:`Control the open state of the menu`},defaultOpen:{control:`boolean`,description:`Control the initial state of the menu`},onOpenChange:{control:!1,action:`onOpenChange`,description:`Callback for when the menu is opened or closed`,table:{category:`Events`}},onSelectionChange:{action:`onSelectionChange`,control:!1,description:`Callback for when the selection changes`,table:{category:`Events`}}}}),S=x.story({args:{label:`Custom Select Label`},render:e=>(0,b.jsxs)(g,{...e,children:[(0,b.jsx)(m,{id:`val1`,children:`Item 1`}),(0,b.jsx)(m,{id:`val2`,children:`Item 2`}),(0,b.jsx)(m,{id:`val3`,children:`Item 3`})]})}),C=x.story({args:{...S.input.args},render:e=>(0,b.jsxs)(g,{...e,children:[(0,b.jsx)(m,{id:`val1`,children:`Item 1`}),(0,b.jsx)(m,{id:`val2`,children:`Item 2`}),(0,b.jsx)(m,{id:`val3`,children:`Item 3`}),(0,b.jsxs)(p,{title:`Section Title`,children:[(0,b.jsx)(m,{id:`val4`,children:`Item 4`}),(0,b.jsx)(m,{id:`val5`,children:`Item 5`})]})]})}),w=x.story({...S.input,args:{...S.input.args,variant:`floating`}}),T=x.story({...S.input,args:{...S.input.args,variant:`ghost`}}),E=x.story({...S.input,args:{...S.input.args,isLoading:!0,loadingLabel:`Loading`}}),D=x.story({args:{...S.input.args},render:e=>(0,b.jsxs)(g,{...e,children:[(0,b.jsx)(m,{id:`1`,textValue:`Home`,children:(0,b.jsxs)(d,{$gap:`4px`,$align:`center`,children:[(0,b.jsx)(l,{icon:`home`}),`Home`]})}),(0,b.jsx)(m,{id:`2`,textValue:`Settings`,children:(0,b.jsxs)(d,{$gap:`4px`,$align:`center`,children:[(0,b.jsx)(l,{icon:`settings`}),`Settings`]})}),(0,b.jsx)(m,{id:`3`,textValue:`Profile`,children:(0,b.jsxs)(d,{$gap:`4px`,$align:`center`,children:[(0,b.jsx)(l,{icon:`account_circle`}),`Profile`]})})]})}),O=[`Primary`,`WithSections`,`Floating`,`Ghost`,`Loading`,`WithCustomContent`],S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    label: "Custom Select Label",
  },
  render: (args) => (
    <CustomSelect {...args}>
      <Item id="val1">Item 1</Item>
      <Item id="val2">Item 2</Item>
      <Item id="val3">Item 3</Item>
    </CustomSelect>
  ),
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
  },
  render: (args) => (
    <CustomSelect {...args}>
      <Item id="val1">Item 1</Item>
      <Item id="val2">Item 2</Item>
      <Item id="val3">Item 3</Item>
      <Section title="Section Title">
        <Item id="val4">Item 4</Item>
        <Item id="val5">Item 5</Item>
      </Section>
    </CustomSelect>
  ),
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    variant: "floating",
  },
})`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    variant: "ghost",
  },
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...E.input.parameters?.docs?.source}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
  },
  render: (args) => (
    <CustomSelect {...args}>
      <Item id="1" textValue="Home">
        <Flex $gap="4px" $align="center">
          <MaterialIcon icon="home" />
          Home
        </Flex>
      </Item>
      <Item id="2" textValue="Settings">
        <Flex $gap="4px" $align="center">
          <MaterialIcon icon="settings" />
          Settings
        </Flex>
      </Item>
      <Item id="3" textValue="Profile">
        <Flex $gap="4px" $align="center">
          <MaterialIcon icon="account_circle" />
          Profile
        </Flex>
      </Item>
    </CustomSelect>
  ),
})`,...D.input.parameters?.docs?.source}}}})))()}k();export{w as Floating,T as Ghost,E as Loading,S as Primary,D as WithCustomContent,C as WithSections,O as __namedExportsOrder};