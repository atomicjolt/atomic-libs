import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{O as t,S as n,St as r,g as i,n as a,r as o,x as s}from"./iframe-DUNBFU4O.js";import{n as c,t as l}from"./MaterialIcon.component-B3GhWlie.js";import{a as u,r as d,t as f}from"./Collection-CBcD_V8_.js";import{n as p,t as m}from"./IconMenu.component-CSsrF04R.js";var h,g,_,v,y,b,x;function S(){return(S=e((()=>{a(),n(),p(),u(),c(),h=r(),g=o.meta({title:`Actions/Menus/IconMenu`,component:m,subcomponents:{Item:f,Section:d},parameters:{layout:`centered`,cssprops:{dropdown:s,menu:t,button:i}},args:{children:void 0},argTypes:{buttonVariant:{control:`select`,options:[`border`,`ghost`,`primary`,`secondary`,`link`,`error`,`success`,`inverted`,`content`],description:`Variant of the trigger button.`,table:{defaultValue:{summary:`"border"`}}},icon:{table:{defaultValue:{summary:`"more_vert"`}}},iconVariant:{control:`select`,options:[`default`,`outlined`,`round`,`sharp`,`two-tone`]},children:{control:!1},"aria-label":{description:`Accessible label for the icon-only trigger button and the menu.`},onAction:{action:`onAction`,description:`Called with the key of the item the user selects.`,table:{category:`Events`}},onClose:{description:`Callback for when the menu is closed.`,table:{category:`Events`}},onOpenChange:{description:`Callback for when the menu is opened or closed.`,table:{category:`Events`}},isOpen:{control:`boolean`,description:`Control the open state of the menu externally.`},defaultOpen:{control:`boolean`,description:`Whether the menu is open by default.`},disabledKeys:{control:`multi-select`,options:[`item1`,`item2`,`item3`],description:`Keys of items that should be disabled.`}}}),_=g.story({args:{"aria-label":`More options`},render:e=>(0,h.jsxs)(m,{...e,children:[(0,h.jsx)(f,{id:`item1`,onAction:()=>alert(`Item 1`),children:`Item 1`},`item1`),(0,h.jsx)(f,{id:`item2`,onAction:()=>alert(`Item 2`),children:`Item 2`},`item2`),(0,h.jsx)(f,{id:`item3`,onAction:()=>alert(`Item 3`),children:`Item 3`},`item3`)]})}),v=g.story({args:{..._.input.args},render:e=>(0,h.jsxs)(m,{...e,children:[(0,h.jsx)(f,{id:`item1`,children:`Item 1`}),(0,h.jsx)(f,{id:`item2`,children:`Item 2`}),(0,h.jsxs)(d,{children:[(0,h.jsx)(f,{id:`item3`,children:`Item 3`}),(0,h.jsx)(f,{id:`item4`,children:`Item 4`})]},`section`)]})}),y=g.story({args:{..._.input.args},render:e=>(0,h.jsxs)(m,{...e,children:[(0,h.jsxs)(f,{id:`item1`,children:[(0,h.jsx)(l,{icon:`edit`}),`Edit`]}),(0,h.jsxs)(f,{id:`item2`,children:[(0,h.jsx)(l,{icon:`delete`}),`Delete`]}),(0,h.jsxs)(f,{id:`item3`,children:[(0,h.jsx)(l,{icon:`archive`}),`Archive`]})]})}),b=g.story({..._.input,args:{..._.input.args,disabledKeys:[`item2`]}}),x=[`Primary`,`WithSections`,`WithIcons`,`DisabledItems`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    disabledKeys: ["item2"],
  },
})`,...b.input.parameters?.docs?.source}}}})))()}S();export{b as DisabledItems,_ as Primary,y as WithIcons,v as WithSections,x as __namedExportsOrder};