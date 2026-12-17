import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{E as t,S as n,St as r,g as i,n as a,r as o,x as s}from"./iframe-DXHPnTil.js";import{n as c,t as l}from"./MaterialIcon.component-B2n-4qQ7.js";import{n as u,t as d}from"./Flex.component-BMiGK84B.js";import{a as f,r as p,t as m}from"./Collection-CosBqM1Q.js";import{n as h,t as g}from"./CustomSelect.component-B60otCnt.js";var _,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{a(),h(),f(),n(),c(),u(),_=r(),v=o.meta({title:`Inputs/Selection/CustomSelect`,component:g,subcomponents:{Item:m,Section:p},parameters:{layout:`centered`,cssprops:{dropdown:s,listbox:t,button:i}},args:{children:void 0},argTypes:{variant:{control:`select`,options:[`default`,`floating`,`ghost`],table:{defaultValue:{summary:`"default"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},maxHeight:{table:{defaultValue:{summary:`300`}}},dropdownPlacement:{table:{defaultValue:{summary:`"bottom start"`}}},placeholder:{table:{defaultValue:{summary:`"Select an option" (localized)`}}},selectedKey:{control:`select`,description:`Control the value of the selected key in a controlled component`,options:[`val1`,`val2`,`val3`,null]},defaultSelectedKey:{control:!1,description:`Control the value of the selected key in an uncontrolled component`},children:{control:!1},isOpen:{control:`boolean`,description:`Control the open state of the menu`},defaultOpen:{control:`boolean`,description:`Control the initial state of the menu`},onOpenChange:{control:!1,action:`onOpenChange`,description:`Callback for when the menu is opened or closed`,table:{category:`Events`}},onSelectionChange:{action:`onSelectionChange`,control:!1,description:`Callback for when the selection changes`,table:{category:`Events`}}}}),y=v.story({args:{label:`Custom Select Label`},render:e=>(0,_.jsxs)(g,{...e,children:[(0,_.jsx)(m,{id:`val1`,children:`Item 1`}),(0,_.jsx)(m,{id:`val2`,children:`Item 2`}),(0,_.jsx)(m,{id:`val3`,children:`Item 3`})]})}),b=v.story({args:{...y.input.args},render:e=>(0,_.jsxs)(g,{...e,children:[(0,_.jsx)(m,{id:`val1`,children:`Item 1`}),(0,_.jsx)(m,{id:`val2`,children:`Item 2`}),(0,_.jsx)(m,{id:`val3`,children:`Item 3`}),(0,_.jsxs)(p,{title:`Section Title`,children:[(0,_.jsx)(m,{id:`val4`,children:`Item 4`}),(0,_.jsx)(m,{id:`val5`,children:`Item 5`})]})]})}),x=v.story({...y.input,args:{...y.input.args,variant:`floating`}}),S=v.story({...y.input,args:{...y.input.args,variant:`ghost`}}),C=v.story({...y.input,args:{...y.input.args,isLoading:!0,loadingLabel:`Loading`}}),w=v.story({args:{...y.input.args},render:e=>(0,_.jsxs)(g,{...e,children:[(0,_.jsx)(m,{id:`1`,textValue:`Home`,children:(0,_.jsxs)(d,{$gap:`4px`,$align:`center`,children:[(0,_.jsx)(l,{icon:`home`}),`Home`]})}),(0,_.jsx)(m,{id:`2`,textValue:`Settings`,children:(0,_.jsxs)(d,{$gap:`4px`,$align:`center`,children:[(0,_.jsx)(l,{icon:`settings`}),`Settings`]})}),(0,_.jsx)(m,{id:`3`,textValue:`Profile`,children:(0,_.jsxs)(d,{$gap:`4px`,$align:`center`,children:[(0,_.jsx)(l,{icon:`account_circle`}),`Profile`]})})]})}),T=[`Primary`,`WithSections`,`Floating`,`Ghost`,`Loading`,`WithCustomContent`],y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    variant: "floating",
  },
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    variant: "ghost",
  },
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...w.input.parameters?.docs?.source}}}})))()}E();export{x as Floating,S as Ghost,C as Loading,y as Primary,w as WithCustomContent,b as WithSections,T as __namedExportsOrder};