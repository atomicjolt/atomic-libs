import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{d as t,f as n,lt as r,o as i,v as a}from"./iframe-CBLuKBTp.js";import{n as o,t as s}from"./MaterialIcon.component-Bf3uwN3T.js";import{a as c,r as l,t as u}from"./Collection-CRdYvJda.js";import{n as d,t as f}from"./IconMenu.component-DR2PU_39.js";import{t as p,w as m}from"./helpers-BR_MiSuH.js";var h,g,_,v,y,b,x;function S(){return(S=e((()=>{m(),n(),d(),c(),o(),h=r(),g={title:`Actions/Menus/IconMenu`,component:f,parameters:{layout:`centered`,cssprops:{dropdown:t,menu:a,button:i}},argTypes:{buttonVariant:{control:`select`,options:[`border`,`ghost`,`primary`,`secondary`,`link`,`error`,`success`,`inverted`,`content`],description:`Variant of the trigger button.`,table:{defaultValue:{summary:`"border"`}}},icon:{table:{defaultValue:{summary:`"more_vert"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},iconVariant:{control:`select`,options:[`default`,`outlined`,`round`,`sharp`,`two-tone`]},children:{control:!1},"aria-label":{...p[`aria-label`],description:`Accessible label for the icon-only trigger button and the menu.`},onAction:{action:`onAction`,description:`Called with the key of the item the user selects.`,table:{category:`Events`}},onClose:{description:`Callback for when the menu is closed.`,table:{category:`Events`}},onOpenChange:{description:`Callback for when the menu is opened or closed.`,table:{category:`Events`}},isOpen:{control:`boolean`,description:`Control the open state of the menu externally.`},defaultOpen:{control:`boolean`,description:`Whether the menu is open by default.`},disabledKeys:{control:`multi-select`,options:[`item1`,`item2`,`item3`],description:`Keys of items that should be disabled.`}}},_={args:{"aria-label":`More options`,children:[(0,h.jsx)(u,{id:`item1`,onAction:()=>alert(`Item 1`),children:`Item 1`},`item1`),(0,h.jsx)(u,{id:`item2`,onAction:()=>alert(`Item 2`),children:`Item 2`},`item2`),(0,h.jsx)(u,{id:`item3`,onAction:()=>alert(`Item 3`),children:`Item 3`},`item3`)]}},v={args:{..._.args,children:[(0,h.jsx)(u,{children:`Item 1`},`item1`),(0,h.jsx)(u,{children:`Item 2`},`item2`),(0,h.jsxs)(l,{children:[(0,h.jsx)(u,{children:`Item 3`},`item3`),(0,h.jsx)(u,{children:`Item 4`},`item4`)]},`section`)]}},y={args:{..._.args,children:[(0,h.jsxs)(u,{children:[(0,h.jsx)(s,{icon:`edit`}),`Edit`]},`item1`),(0,h.jsxs)(u,{children:[(0,h.jsx)(s,{icon:`delete`}),`Delete`]},`item2`),(0,h.jsxs)(u,{children:[(0,h.jsx)(s,{icon:`archive`}),`Archive`]},`item3`)]}},b={args:{..._.args,disabledKeys:[`item2`]}},x=[`Primary`,`WithSections`,`WithIcons`,`DisabledItems`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    "aria-label": "More options",
    children: [<Item id="item1" key="item1" onAction={() => alert("Item 1")}>
        Item 1
      </Item>, <Item id="item2" key="item2" onAction={() => alert("Item 2")}>
        Item 2
      </Item>, <Item id="item3" key="item3" onAction={() => alert("Item 3")}>
        Item 3
      </Item>]
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: [<Item key="item1">Item 1</Item>, <Item key="item2">Item 2</Item>, <Section key="section">
        <Item key="item3">Item 3</Item>
        <Item key="item4">Item 4</Item>
      </Section>]
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: [<Item key="item1">
        <MaterialIcon icon="edit" />
        Edit
      </Item>, <Item key="item2">
        <MaterialIcon icon="delete" />
        Delete
      </Item>, <Item key="item3">
        <MaterialIcon icon="archive" />
        Archive
      </Item>]
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    disabledKeys: ["item2"]
  }
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as DisabledItems,_ as Primary,y as WithIcons,v as WithSections,x as __namedExportsOrder,g as default};