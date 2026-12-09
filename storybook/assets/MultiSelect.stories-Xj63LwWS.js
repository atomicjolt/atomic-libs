import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,E as n,S as r,n as i,r as a,x as o,zt as s}from"./iframe-FIEQ12dw.js";import{a as c,t as l}from"./Collection-Bf_anjs9.js";import{n as u,t as d}from"./MultiSelect.component-BMbw_INC.js";import{C as f,c as p,u as m}from"./helpers-B5OrYhd_.js";var h,g,_,v,y,b;function x(){return(x=e((()=>{i(),s(),f(),u(),c(),r(),h=t(),g=a.meta({title:`Inputs/Selection/MultiSelect`,component:d,subcomponents:{Item:l},parameters:{layout:`centered`,cssprops:{dropdown:o,listbox:n}},args:{children:void 0},argTypes:{...p,...m,placeholder:{...p.placeholder,table:{...p.placeholder.table,defaultValue:{summary:`"Select an option"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},maxHeight:{table:{defaultValue:{summary:`300`}}},dropdownPlacement:{table:{defaultValue:{summary:`"bottom start"`}}},selectedKeys:{control:`multi-select`,description:`Control the value of the selected keys in a controlled component`,options:[`val1`,`val2`,`val3`]},defaultSelectedKeys:{control:!1,description:`Control the value of the selected keys in an uncontrolled component`},children:{control:!1},isOpen:{control:`boolean`,description:`Control the open state of the menu`},defaultOpen:{control:`boolean`,description:`Control the initial state of the menu`},onOpenChange:{control:!1,action:`onOpenChange`,description:`Callback for when the menu is opened or closed`,table:{category:`Events`}},onSelectionChange:{action:`onSelectionChange`,control:!1,description:`Callback for when the selection changes`,table:{category:`Events`}}}}),_=g.story({args:{label:`Multiselect Label`},render:e=>(0,h.jsxs)(d,{...e,children:[(0,h.jsx)(l,{id:`val1`,children:`Option 1`}),(0,h.jsx)(l,{id:`val2`,children:`Option 2`}),(0,h.jsx)(l,{id:`val3`,children:`Option 3`})]})}),v=g.story({..._.input,args:{..._.input.args,variant:`floating`}}),y=g.story({..._.input,args:{..._.input.args,isLoading:!0,loadingLabel:`Loading`}}),b=[`Default`,`Floating`,`Loading`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Default.input,
  args: {
    ...Default.input.args,
    variant: "floating",
  },
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Default.input,
  args: {
    ...Default.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...y.input.parameters?.docs?.source}}}})))()}x();export{_ as Default,v as Floating,y as Loading,b as __namedExportsOrder};