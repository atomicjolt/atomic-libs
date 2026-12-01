import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{d as t,f as n,g as r,lt as i,o as a}from"./iframe-CiBAhhf8.js";import{n as o,t as s}from"./MaterialIcon.component-DGmmSm6q.js";import{n as c,t as l}from"./Flex.component-BBOOpAfq.js";import{a as u,r as d,t as f}from"./Collection-lcynHRzc.js";import{n as p,t as m}from"./CustomSelect.component-Dri7J2RJ.js";import{c as h,u as g,w as _}from"./helpers-D6SWD13x.js";var v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{_(),p(),u(),n(),o(),c(),v=i(),y={title:`Inputs/Selection/CustomSelect`,component:m,parameters:{layout:`centered`,cssprops:{dropdown:t,listbox:r,button:a}},argTypes:{...h,...g,variant:{control:`select`,options:[`default`,`floating`,`ghost`],table:{defaultValue:{summary:`"default"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},maxHeight:{table:{defaultValue:{summary:`300`}}},dropdownPlacement:{table:{defaultValue:{summary:`"bottom start"`}}},placeholder:{...h.placeholder,table:{...h.placeholder.table,defaultValue:{summary:`"Select an option" (localized)`}}},selectedKey:{control:`select`,description:`Control the value of the selected key in a controlled component`,options:[`val1`,`val2`,`val3`,null]},defaultSelectedKey:{control:!1,description:`Control the value of the selected key in an uncontrolled component`},children:{control:!1},isOpen:{control:`boolean`,description:`Control the open state of the menu`},defaultOpen:{control:`boolean`,description:`Control the initial state of the menu`},onOpenChange:{control:!1,action:`onOpenChange`,description:`Callback for when the menu is opened or closed`,table:{category:`Events`}},onSelectionChange:{action:`onSelectionChange`,control:!1,description:`Callback for when the selection changes`,table:{category:`Events`}}}},b={args:{label:`Custom Select Label`,children:[(0,v.jsx)(f,{id:`val1`,children:`Item 1`}),(0,v.jsx)(f,{id:`val2`,children:`Item 2`}),(0,v.jsx)(f,{id:`val3`,children:`Item 3`})]}},x={args:{...b.args,children:[(0,v.jsx)(f,{id:`val1`,children:`Item 1`}),(0,v.jsx)(f,{id:`val2`,children:`Item 2`}),(0,v.jsx)(f,{id:`val3`,children:`Item 3`}),(0,v.jsxs)(d,{title:`Section Title`,children:[(0,v.jsx)(f,{id:`val4`,children:`Item 4`}),(0,v.jsx)(f,{id:`val5`,children:`Item 5`})]})]}},S={args:{...b.args,variant:`floating`}},C={args:{...b.args,variant:`ghost`}},w={args:{...b.args,isLoading:!0,loadingLabel:`Loading`}},T={args:{...b.args,children:[(0,v.jsx)(f,{textValue:`Home`,children:(0,v.jsxs)(l,{$gap:`4px`,$align:`center`,children:[(0,v.jsx)(s,{icon:`home`}),`Home`]})},`1`),(0,v.jsx)(f,{textValue:`Settings`,children:(0,v.jsxs)(l,{$gap:`4px`,$align:`center`,children:[(0,v.jsx)(s,{icon:`settings`}),`Settings`]})},`2`),(0,v.jsx)(f,{textValue:`Profile`,children:(0,v.jsxs)(l,{$gap:`4px`,$align:`center`,children:[(0,v.jsx)(s,{icon:`account_circle`}),`Profile`]})},`3`)]}},E=[`Primary`,`WithSections`,`Floating`,`Ghost`,`Loading`,`WithCustomContent`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Custom Select Label",
    children: [<Item id="val1">Item 1</Item>, <Item id="val2">Item 2</Item>, <Item id="val3">Item 3</Item>]
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: [<Item id="val1">Item 1</Item>, <Item id="val2">Item 2</Item>, <Item id="val3">Item 3</Item>, <Section title="Section Title">
        <Item id="val4">Item 4</Item>
        <Item id="val5">Item 5</Item>
      </Section>]
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "floating"
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "ghost"
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isLoading: true,
    loadingLabel: "Loading"
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: [<Item key="1" textValue="Home">
        <Flex $gap="4px" $align="center">
          <MaterialIcon icon="home" />
          Home
        </Flex>
      </Item>, <Item key="2" textValue="Settings">
        <Flex $gap="4px" $align="center">
          <MaterialIcon icon="settings" />
          Settings
        </Flex>
      </Item>, <Item key="3" textValue="Profile">
        <Flex $gap="4px" $align="center">
          <MaterialIcon icon="account_circle" />
          Profile
        </Flex>
      </Item>]
  }
}`,...T.parameters?.docs?.source}}}})))()}D();export{S as Floating,C as Ghost,w as Loading,b as Primary,T as WithCustomContent,x as WithSections,E as __namedExportsOrder,y as default};