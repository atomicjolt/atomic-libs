import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,E as n,S as r,St as i,n as a,r as o,zt as s}from"./iframe-CAYbBX0I.js";import{a as c,r as l,t as u}from"./Collection-zV8mELhA.js";import{f as d,s as f}from"./helpers-CEMSm09r.js";import{n as p,t as m}from"./ListBox.component-BqsFkEL-.js";var h,g,_,v,y,b,x;function S(){return(S=e((()=>{s(),a(),d(),r(),p(),c(),h=i(),t(),{fn:g}=__STORYBOOK_MODULE_TEST__,_=o.meta({title:`Inputs/Selection/ListBox`,component:m,subcomponents:{Item:u,Section:l},parameters:{cssprops:{listbox:n}},args:{onSelectionChange:g(),children:void 0},argTypes:{...f,size:{control:`select`,options:[`small`,`medium`,`large`,`auto`,`full`],description:`The size of the listbox`,table:{defaultValue:{summary:`"medium"`}}},label:{control:`text`,description:"Visible label rendered above the listbox. Without one, set `aria-label`."},children:{control:!1}}}),v=_.story({args:{"aria-label":`Categories`,selectionMode:`single`,defaultSelectedKeys:[`news`],selectionBehavior:`toggle`,onSelectionChange:g()},render:e=>(0,h.jsxs)(m,{...e,children:[(0,h.jsx)(u,{id:`news`,children:`News`}),(0,h.jsx)(u,{id:`travel`,children:`Travel`}),(0,h.jsx)(u,{id:`gaming`,children:`Gaming`}),(0,h.jsx)(u,{id:`shopping`,children:`Shopping`})]})}),y=_.story({...v.input,args:{...v.input.args,selectionMode:`multiple`,defaultSelectedKeys:[`news`,`gaming`]}}),b=_.story({args:{...v.input.args},render:e=>(0,h.jsxs)(m,{...e,children:[(0,h.jsx)(u,{id:`news`,children:`News`}),(0,h.jsx)(u,{id:`travel`,children:`Travel`}),(0,h.jsx)(u,{id:`gaming`,children:`Gaming`}),(0,h.jsx)(u,{id:`shopping`,children:`Shopping`}),(0,h.jsxs)(l,{title:`Section Title`,children:[(0,h.jsx)(u,{id:4,children:`Option 4`}),(0,h.jsx)(u,{id:5,children:`Option 5`})]})]})}),x=[`Primary`,`MultipleSelection`,`WithSections`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    "aria-label": "Categories",
    selectionMode: "single",
    defaultSelectedKeys: ["news"],
    selectionBehavior: "toggle",
    onSelectionChange: fn(),
  },
  render: (args) => (
    <ListBox {...args}>
      <Item id="news">News</Item>
      <Item id="travel">Travel</Item>
      <Item id="gaming">Gaming</Item>
      <Item id="shopping">Shopping</Item>
    </ListBox>
  ),
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    selectionMode: "multiple",
    defaultSelectedKeys: ["news", "gaming"],
  },
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
  },
  render: (args) => (
    <ListBox {...args}>
      <Item id="news">News</Item>
      <Item id="travel">Travel</Item>
      <Item id="gaming">Gaming</Item>
      <Item id="shopping">Shopping</Item>
      <Section title="Section Title">
        <Item id={4}>Option 4</Item>
        <Item id={5}>Option 5</Item>
      </Section>
    </ListBox>
  ),
})`,...b.input.parameters?.docs?.source}}}})))()}S();export{y as MultipleSelection,v as Primary,b as WithSections,x as __namedExportsOrder};