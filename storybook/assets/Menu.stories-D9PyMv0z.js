import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{St as t,n,r}from"./iframe-CAYbBX0I.js";import{a as i,r as a,t as o}from"./Collection-zV8mELhA.js";import{n as s,t as c}from"./Menu.component-DJiOoPCy.js";var l,u,d,f,p;function m(){return(m=e((()=>{n(),s(),i(),l=t(),u=r.meta({title:`Actions/Menus/Menu`,component:c,subcomponents:{Item:o,Section:a},decorators:[e=>(0,l.jsx)(`div`,{style:{border:`var(--border)`,borderRadius:`var(--radius)`,padding:`1px`},children:(0,l.jsx)(e,{})})],parameters:{layout:`centered`},args:{children:void 0},argTypes:{onAction:{action:`onAction`,description:`Called with the key of the item the user selects.`,table:{category:`Events`}},selectionMode:{control:`select`,options:[`none`,`single`,`multiple`],description:`Whether items can be selected, and how many at once.`,table:{category:`Selection`}},selectedKeys:{control:`multi-select`,options:[`1`,`2`,`3`],description:`Keys of the selected items (controlled).`,table:{category:`Selection`}},onClose:{description:`Callback for when the menu is closed.`,table:{category:`Events`}},disabledKeys:{control:`multi-select`,options:[`1`,`2`,`3`],description:`Keys of items that should be disabled.`},shouldFocusWrap:{control:`boolean`,description:`Whether focus should wrap around the menu when using the keyboard.`}}}),d=u.story({args:{"aria-label":`Actions`},render:e=>(0,l.jsxs)(c,{...e,children:[(0,l.jsx)(o,{id:`1`,onAction:()=>alert(`Item 1`),children:`Item 1`}),(0,l.jsx)(o,{id:`2`,onAction:()=>alert(`Item 2`),children:`Item 2`}),(0,l.jsx)(o,{id:`3`,onAction:()=>alert(`Item 3`),children:`Item 3`})]})}),f=u.story({args:{"aria-label":`Actions`},render:e=>(0,l.jsxs)(c,{...e,children:[(0,l.jsxs)(a,{title:`Section 1`,children:[(0,l.jsx)(o,{id:`1`,onAction:()=>alert(`Item 1`),children:`First Item in Section 1`}),(0,l.jsx)(o,{id:`2`,onAction:()=>alert(`Item 2`),children:`Second Item in Section 1`})]},`section1`),(0,l.jsxs)(a,{title:`Section 2`,children:[(0,l.jsx)(o,{id:`3`,onAction:()=>alert(`Item 3`),children:`First Item in Section 2`}),(0,l.jsx)(o,{id:`4`,onAction:()=>alert(`Item 4`),children:`Second Item in Section 2`})]},`section2`)]})}),p=[`Primary`,`WithSections`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    "aria-label": "Actions",
  },
  render: (args) => (
    <Menu {...args}>
      <Item id="1" onAction={() => alert("Item 1")}>
        Item 1
      </Item>
      <Item id="2" onAction={() => alert("Item 2")}>
        Item 2
      </Item>
      <Item id="3" onAction={() => alert("Item 3")}>
        Item 3
      </Item>
    </Menu>
  ),
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    "aria-label": "Actions",
  },
  render: (args) => (
    <Menu {...args}>
      <Section key="section1" title="Section 1">
        <Item id="1" onAction={() => alert("Item 1")}>
          First Item in Section 1
        </Item>
        <Item id="2" onAction={() => alert("Item 2")}>
          Second Item in Section 1
        </Item>
      </Section>
      <Section key="section2" title="Section 2">
        <Item id="3" onAction={() => alert("Item 3")}>
          First Item in Section 2
        </Item>
        <Item id="4" onAction={() => alert("Item 4")}>
          Second Item in Section 2
        </Item>
      </Section>
    </Menu>
  ),
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{d as Primary,f as WithSections,p as __namedExportsOrder};