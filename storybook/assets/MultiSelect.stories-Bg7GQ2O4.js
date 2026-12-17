import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{E as t,Rt as n,S as r,St as i,n as a,r as o,x as s}from"./iframe-DXHPnTil.js";import{a as c,t as l}from"./Collection-CosBqM1Q.js";import{n as u,t as d}from"./MultiSelect.component-D3zcQ0HN.js";var f,p,m,h,g,_;function v(){return(v=e((()=>{a(),n(),u(),c(),r(),f=i(),p=o.meta({title:`Inputs/Selection/MultiSelect`,component:d,subcomponents:{Item:l},parameters:{layout:`centered`,cssprops:{dropdown:s,listbox:t}},args:{children:void 0},argTypes:{placeholder:{table:{defaultValue:{summary:`"Select an option"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},maxHeight:{table:{defaultValue:{summary:`300`}}},dropdownPlacement:{table:{defaultValue:{summary:`"bottom start"`}}},selectedKeys:{control:`multi-select`,description:`Control the value of the selected keys in a controlled component`,options:[`val1`,`val2`,`val3`]},defaultSelectedKeys:{control:!1,description:`Control the value of the selected keys in an uncontrolled component`},children:{control:!1},isOpen:{control:`boolean`,description:`Control the open state of the menu`},defaultOpen:{control:`boolean`,description:`Control the initial state of the menu`},onOpenChange:{control:!1,action:`onOpenChange`,description:`Callback for when the menu is opened or closed`,table:{category:`Events`}},onSelectionChange:{action:`onSelectionChange`,control:!1,description:`Callback for when the selection changes`,table:{category:`Events`}}}}),m=p.story({args:{label:`Multiselect Label`},render:e=>(0,f.jsxs)(d,{...e,children:[(0,f.jsx)(l,{id:`val1`,children:`Option 1`}),(0,f.jsx)(l,{id:`val2`,children:`Option 2`}),(0,f.jsx)(l,{id:`val3`,children:`Option 3`})]})}),h=p.story({...m.input,args:{...m.input.args,variant:`floating`}}),g=p.story({...m.input,args:{...m.input.args,isLoading:!0,loadingLabel:`Loading`}}),_=[`Default`,`Floating`,`Loading`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    label: "Multiselect Label",
  },
  render: (args) => (
    <MultiSelect {...args}>
      <Item id="val1">Option 1</Item>
      <Item id="val2">Option 2</Item>
      <Item id="val3">Option 3</Item>
    </MultiSelect>
  ),
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Default.input,
  args: {
    ...Default.input.args,
    variant: "floating",
  },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Default.input,
  args: {
    ...Default.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{m as Default,h as Floating,g as Loading,_ as __namedExportsOrder};