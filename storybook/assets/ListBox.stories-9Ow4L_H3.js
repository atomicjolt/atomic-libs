import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ot as t,S as n,dt as r,kt as i,n as a,r as o,v as s}from"./iframe-C6lAKzM7.js";import{a as c,r as l,t as u}from"./Collection-DfiICo38.js";import{n as d,t as f}from"./ListBox.component-C0izQeH6.js";import{C as p,f as m,t as h,y as g}from"./helpers-CFTmSY9M.js";var _,v,y,b,x,S,C;function w(){return(w=e((()=>{t(),a(),p(),s(),d(),c(),_=r(),i(),{fn:v}=__STORYBOOK_MODULE_TEST__,y=o.meta({title:`Inputs/Selection/ListBox`,component:f,parameters:{cssprops:{listbox:n}},args:{children:void 0},argTypes:{...m,...h,...g,size:{control:`select`,options:[`small`,`medium`,`large`,`auto`,`full`],description:`The size of the listbox`,table:{defaultValue:{summary:`"medium"`}}},label:{control:`text`,description:"Visible label rendered above the listbox. Without one, set `aria-label`."},children:{control:!1}}}),b=y.story({args:{"aria-label":`Categories`,selectionMode:`single`,defaultSelectedKeys:[`news`],selectionBehavior:`toggle`,onSelectionChange:v()},render:e=>(0,_.jsxs)(f,{...e,children:[(0,_.jsx)(u,{id:`news`,children:`News`},`1`),(0,_.jsx)(u,{id:`travel`,children:`Travel`},`2`),(0,_.jsx)(u,{id:`gaming`,children:`Gaming`},`3`),(0,_.jsx)(u,{id:`shopping`,children:`Shopping`},`4`)]})}),x=y.story({...b.input,args:{...b.input.args,selectionMode:`multiple`,defaultSelectedKeys:[`news`,`gaming`]}}),S=y.story({args:{...b.input.args},render:e=>(0,_.jsxs)(f,{...e,children:[(0,_.jsx)(u,{id:`news`,children:`News`},`1`),(0,_.jsx)(u,{id:`travel`,children:`Travel`},`2`),(0,_.jsx)(u,{id:`gaming`,children:`Gaming`},`3`),(0,_.jsx)(u,{id:`shopping`,children:`Shopping`},`4`),(0,_.jsxs)(l,{title:`Section Title`,children:[(0,_.jsx)(u,{id:4,children:`Option 4`}),(0,_.jsx)(u,{id:5,children:`Option 5`})]})]})}),C=[`Primary`,`MultipleSelection`,`WithSections`],b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    "aria-label": "Categories",
    selectionMode: "single",
    defaultSelectedKeys: ["news"],
    selectionBehavior: "toggle",
    onSelectionChange: fn(),
  },
  render: (args) => (
    <ListBox {...args}>
      <Item key="1" id="news">
        News
      </Item>
      <Item key="2" id="travel">
        Travel
      </Item>
      <Item key="3" id="gaming">
        Gaming
      </Item>
      <Item key="4" id="shopping">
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
      <Item key="1" id="news">
        News
      </Item>
      <Item key="2" id="travel">
        Travel
      </Item>
      <Item key="3" id="gaming">
        Gaming
      </Item>
      <Item key="4" id="shopping">
        Shopping
      </Item>
      <Section title="Section Title">
        <Item id={4}>Option 4</Item>
        <Item id={5}>Option 5</Item>
      </Section>
    </ListBox>
  ),
})`,...S.input.parameters?.docs?.source}}}})))()}w();export{x as MultipleSelection,b as Primary,S as WithSections,C as __namedExportsOrder};