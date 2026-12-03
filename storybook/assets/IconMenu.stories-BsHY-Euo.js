import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{_ as t,dt as n,f as r,n as i,r as a,v as o,w as s}from"./iframe-Dr8HJHax.js";import{n as c,t as l}from"./MaterialIcon.component-Dc-ZhDQ9.js";import{a as u,r as d,t as f}from"./Collection-DUz5gHga.js";import{n as p,t as m}from"./IconMenu.component-CMqyukGS.js";import{C as h,t as g}from"./helpers-Bw3aO825.js";var _,v,y,b,x,S,C;function w(){return(w=e((()=>{i(),h(),o(),p(),u(),c(),_=n(),v=a.meta({title:`Actions/Menus/IconMenu`,component:m,parameters:{layout:`centered`,cssprops:{dropdown:t,menu:s,button:r}},args:{children:void 0},argTypes:{buttonVariant:{control:`select`,options:[`border`,`ghost`,`primary`,`secondary`,`link`,`error`,`success`,`inverted`,`content`],description:`Variant of the trigger button.`,table:{defaultValue:{summary:`"border"`}}},icon:{table:{defaultValue:{summary:`"more_vert"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},iconVariant:{control:`select`,options:[`default`,`outlined`,`round`,`sharp`,`two-tone`]},children:{control:!1},"aria-label":{...g[`aria-label`],description:`Accessible label for the icon-only trigger button and the menu.`},onAction:{action:`onAction`,description:`Called with the key of the item the user selects.`,table:{category:`Events`}},onClose:{description:`Callback for when the menu is closed.`,table:{category:`Events`}},onOpenChange:{description:`Callback for when the menu is opened or closed.`,table:{category:`Events`}},isOpen:{control:`boolean`,description:`Control the open state of the menu externally.`},defaultOpen:{control:`boolean`,description:`Whether the menu is open by default.`},disabledKeys:{control:`multi-select`,options:[`item1`,`item2`,`item3`],description:`Keys of items that should be disabled.`}}}),y=v.story({args:{"aria-label":`More options`},render:e=>(0,_.jsxs)(m,{...e,children:[(0,_.jsx)(f,{id:`item1`,onAction:()=>alert(`Item 1`),children:`Item 1`},`item1`),(0,_.jsx)(f,{id:`item2`,onAction:()=>alert(`Item 2`),children:`Item 2`},`item2`),(0,_.jsx)(f,{id:`item3`,onAction:()=>alert(`Item 3`),children:`Item 3`},`item3`)]})}),b=v.story({args:{...y.input.args},render:e=>(0,_.jsxs)(m,{...e,children:[(0,_.jsx)(f,{children:`Item 1`},`item1`),(0,_.jsx)(f,{children:`Item 2`},`item2`),(0,_.jsxs)(d,{children:[(0,_.jsx)(f,{children:`Item 3`},`item3`),(0,_.jsx)(f,{children:`Item 4`},`item4`)]},`section`)]})}),x=v.story({args:{...y.input.args},render:e=>(0,_.jsxs)(m,{...e,children:[(0,_.jsxs)(f,{children:[(0,_.jsx)(l,{icon:`edit`}),`Edit`]},`item1`),(0,_.jsxs)(f,{children:[(0,_.jsx)(l,{icon:`delete`}),`Delete`]},`item2`),(0,_.jsxs)(f,{children:[(0,_.jsx)(l,{icon:`archive`}),`Archive`]},`item3`)]})}),S=v.story({...y.input,args:{...y.input.args,disabledKeys:[`item2`]}}),C=[`Primary`,`WithSections`,`WithIcons`,`DisabledItems`],y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    "aria-label": "More options",
  },
  render: (args) => (
    <IconMenu {...args}>
      <Item id="item1" key="item1" onAction={() => alert("Item 1")}>
        Item 1
      </Item>
      <Item id="item2" key="item2" onAction={() => alert("Item 2")}>
        Item 2
      </Item>
      <Item id="item3" key="item3" onAction={() => alert("Item 3")}>
        Item 3
      </Item>
    </IconMenu>
  ),
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
  },
  render: (args) => (
    <IconMenu {...args}>
      <Item key="item1">Item 1</Item>
      <Item key="item2">Item 2</Item>
      <Section key="section">
        <Item key="item3">Item 3</Item>
        <Item key="item4">Item 4</Item>
      </Section>
    </IconMenu>
  ),
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
  },
  render: (args) => (
    <IconMenu {...args}>
      <Item key="item1">
        <MaterialIcon icon="edit" />
        Edit
      </Item>
      <Item key="item2">
        <MaterialIcon icon="delete" />
        Delete
      </Item>
      <Item key="item3">
        <MaterialIcon icon="archive" />
        Archive
      </Item>
    </IconMenu>
  ),
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    disabledKeys: ["item2"],
  },
})`,...S.input.parameters?.docs?.source}}}})))()}w();export{S as DisabledItems,y as Primary,x as WithIcons,b as WithSections,C as __namedExportsOrder};