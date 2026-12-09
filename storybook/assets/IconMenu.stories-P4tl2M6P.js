import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,O as n,S as r,g as i,n as a,r as o,x as s}from"./iframe-okUocIUP.js";import{n as c,t as l}from"./MaterialIcon.component-BvxIikYT.js";import{a as u,r as d,t as f}from"./Collection-BKq7I9QH.js";import{n as p,t as m}from"./IconMenu.component-Cee8eOEf.js";import{C as h,t as g}from"./helpers-BK-3Suyw.js";var _,v,y,b,x,S,C;function w(){return(w=e((()=>{a(),h(),r(),p(),u(),c(),_=t(),v=o.meta({title:`Actions/Menus/IconMenu`,component:m,subcomponents:{Item:f,Section:d},parameters:{layout:`centered`,cssprops:{dropdown:s,menu:n,button:i}},args:{children:void 0},argTypes:{buttonVariant:{control:`select`,options:[`border`,`ghost`,`primary`,`secondary`,`link`,`error`,`success`,`inverted`,`content`],description:`Variant of the trigger button.`,table:{defaultValue:{summary:`"border"`}}},icon:{table:{defaultValue:{summary:`"more_vert"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},iconVariant:{control:`select`,options:[`default`,`outlined`,`round`,`sharp`,`two-tone`]},children:{control:!1},"aria-label":{...g[`aria-label`],description:`Accessible label for the icon-only trigger button and the menu.`},onAction:{action:`onAction`,description:`Called with the key of the item the user selects.`,table:{category:`Events`}},onClose:{description:`Callback for when the menu is closed.`,table:{category:`Events`}},onOpenChange:{description:`Callback for when the menu is opened or closed.`,table:{category:`Events`}},isOpen:{control:`boolean`,description:`Control the open state of the menu externally.`},defaultOpen:{control:`boolean`,description:`Whether the menu is open by default.`},disabledKeys:{control:`multi-select`,options:[`item1`,`item2`,`item3`],description:`Keys of items that should be disabled.`}}}),y=v.story({args:{"aria-label":`More options`},render:e=>(0,_.jsxs)(m,{...e,children:[(0,_.jsx)(f,{id:`item1`,onAction:()=>alert(`Item 1`),children:`Item 1`},`item1`),(0,_.jsx)(f,{id:`item2`,onAction:()=>alert(`Item 2`),children:`Item 2`},`item2`),(0,_.jsx)(f,{id:`item3`,onAction:()=>alert(`Item 3`),children:`Item 3`},`item3`)]})}),b=v.story({args:{...y.input.args},render:e=>(0,_.jsxs)(m,{...e,children:[(0,_.jsx)(f,{id:`item1`,children:`Item 1`}),(0,_.jsx)(f,{id:`item2`,children:`Item 2`}),(0,_.jsxs)(d,{children:[(0,_.jsx)(f,{id:`item3`,children:`Item 3`}),(0,_.jsx)(f,{id:`item4`,children:`Item 4`})]},`section`)]})}),x=v.story({args:{...y.input.args},render:e=>(0,_.jsxs)(m,{...e,children:[(0,_.jsxs)(f,{id:`item1`,children:[(0,_.jsx)(l,{icon:`edit`}),`Edit`]}),(0,_.jsxs)(f,{id:`item2`,children:[(0,_.jsx)(l,{icon:`delete`}),`Delete`]}),(0,_.jsxs)(f,{id:`item3`,children:[(0,_.jsx)(l,{icon:`archive`}),`Archive`]})]})}),S=v.story({...y.input,args:{...y.input.args,disabledKeys:[`item2`]}}),C=[`Primary`,`WithSections`,`WithIcons`,`DisabledItems`],y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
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
      <Item id="item1">Item 1</Item>
      <Item id="item2">Item 2</Item>
      <Section key="section">
        <Item id="item3">Item 3</Item>
        <Item id="item4">Item 4</Item>
      </Section>
    </IconMenu>
  ),
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
  },
  render: (args) => (
    <IconMenu {...args}>
      <Item id="item1">
        <MaterialIcon icon="edit" />
        Edit
      </Item>
      <Item id="item2">
        <MaterialIcon icon="delete" />
        Delete
      </Item>
      <Item id="item3">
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