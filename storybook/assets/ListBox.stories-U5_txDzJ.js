import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,Ct as n,E as r,S as i,Vt as a,n as o,r as s}from"./iframe-okUocIUP.js";import{a as c,r as l,t as u}from"./Collection-BKq7I9QH.js";import{n as d,t as f}from"./ListBox.component-DYpqSHzv.js";import{C as p,f as m,t as h,y as g}from"./helpers-BK-3Suyw.js";var _,v,y,b,x,S,C;function w(){return(w=e((()=>{t(),o(),p(),i(),d(),c(),_=n(),a(),{fn:v}=__STORYBOOK_MODULE_TEST__,y=s.meta({title:`Inputs/Selection/ListBox`,component:f,subcomponents:{Item:u,Section:l},parameters:{cssprops:{listbox:r}},args:{children:void 0},argTypes:{...m,...h,...g,size:{control:`select`,options:[`small`,`medium`,`large`,`auto`,`full`],description:`The size of the listbox`,table:{defaultValue:{summary:`"medium"`}}},label:{control:`text`,description:"Visible label rendered above the listbox. Without one, set `aria-label`."},children:{control:!1}}}),b=y.story({args:{"aria-label":`Categories`,selectionMode:`single`,defaultSelectedKeys:[`news`],selectionBehavior:`toggle`,onSelectionChange:v()},render:e=>(0,_.jsxs)(f,{...e,children:[(0,_.jsx)(u,{id:`news`,children:`News`}),(0,_.jsx)(u,{id:`travel`,children:`Travel`}),(0,_.jsx)(u,{id:`gaming`,children:`Gaming`}),(0,_.jsx)(u,{id:`shopping`,children:`Shopping`})]})}),x=y.story({...b.input,args:{...b.input.args,selectionMode:`multiple`,defaultSelectedKeys:[`news`,`gaming`]}}),S=y.story({args:{...b.input.args},render:e=>(0,_.jsxs)(f,{...e,children:[(0,_.jsx)(u,{id:`news`,children:`News`}),(0,_.jsx)(u,{id:`travel`,children:`Travel`}),(0,_.jsx)(u,{id:`gaming`,children:`Gaming`}),(0,_.jsx)(u,{id:`shopping`,children:`Shopping`}),(0,_.jsxs)(l,{title:`Section Title`,children:[(0,_.jsx)(u,{id:4,children:`Option 4`}),(0,_.jsx)(u,{id:5,children:`Option 5`})]})]})}),C=[`Primary`,`MultipleSelection`,`WithSections`],b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    "aria-label": "Categories",
    selectionMode: "single",
    defaultSelectedKeys: ["news"],
    selectionBehavior: "toggle",
    onSelectionChange: fn(),
  },
  render: (args) => (
    <ListBox {...args}>
      <Item id="news">
        News
      </Item>
      <Item id="travel">
        Travel
      </Item>
      <Item id="gaming">
        Gaming
      </Item>
      <Item id="shopping">
        Shopping
      </Item>
    </ListBox>
  ),
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    selectionMode: "multiple",
    defaultSelectedKeys: ["news", "gaming"],
  },
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
  },
  render: (args) => (
    <ListBox {...args}>
      <Item id="news">
        News
      </Item>
      <Item id="travel">
        Travel
      </Item>
      <Item id="gaming">
        Gaming
      </Item>
      <Item id="shopping">
        Shopping
      </Item>
      <Section title="Section Title">
        <Item id={4}>Option 4</Item>
        <Item id={5}>Option 5</Item>
      </Section>
    </ListBox>
  ),
})`,...S.input.parameters?.docs?.source}}}})))()}w();export{x as MultipleSelection,b as Primary,S as WithSections,C as __namedExportsOrder};