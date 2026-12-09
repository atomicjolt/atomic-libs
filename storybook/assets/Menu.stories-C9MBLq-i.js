import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,n,r}from"./iframe-okUocIUP.js";import{a as i,r as a,t as o}from"./Collection-BKq7I9QH.js";import{n as s,t as c}from"./Menu.component-CmOsH28L.js";import{C as l,t as u}from"./helpers-BK-3Suyw.js";var d,f,p,m,h;function g(){return(g=e((()=>{n(),s(),i(),l(),d=t(),f=r.meta({title:`Actions/Menus/Menu`,component:c,subcomponents:{Item:o,Section:a},decorators:[e=>(0,d.jsx)(`div`,{style:{border:`var(--border)`,borderRadius:`var(--radius)`,padding:`1px`},children:(0,d.jsx)(e,{})})],parameters:{layout:`centered`},args:{children:void 0},argTypes:{...u,onAction:{action:`onAction`,description:`Called with the key of the item the user selects.`,table:{category:`Events`}},selectionMode:{control:`select`,options:[`none`,`single`,`multiple`],description:`Whether items can be selected, and how many at once.`,table:{category:`Selection`}},selectedKeys:{control:`multi-select`,options:[`1`,`2`,`3`],description:`Keys of the selected items (controlled).`,table:{category:`Selection`}},onClose:{description:`Callback for when the menu is closed.`,table:{category:`Events`}},disabledKeys:{control:`multi-select`,options:[`1`,`2`,`3`],description:`Keys of items that should be disabled.`},shouldFocusWrap:{control:`boolean`,description:`Whether focus should wrap around the menu when using the keyboard.`}}}),p=f.story({args:{"aria-label":`Actions`},render:e=>(0,d.jsxs)(c,{...e,children:[(0,d.jsx)(o,{id:`1`,onAction:()=>alert(`Item 1`),children:`Item 1`}),(0,d.jsx)(o,{id:`2`,onAction:()=>alert(`Item 2`),children:`Item 2`}),(0,d.jsx)(o,{id:`3`,onAction:()=>alert(`Item 3`),children:`Item 3`})]})}),m=f.story({args:{"aria-label":`Actions`},render:e=>(0,d.jsxs)(c,{...e,children:[(0,d.jsxs)(a,{title:`Section 1`,children:[(0,d.jsx)(o,{id:`1`,onAction:()=>alert(`Item 1`),children:`First Item in Section 1`}),(0,d.jsx)(o,{id:`2`,onAction:()=>alert(`Item 2`),children:`Second Item in Section 1`})]},`section1`),(0,d.jsxs)(a,{title:`Section 2`,children:[(0,d.jsx)(o,{id:`3`,onAction:()=>alert(`Item 3`),children:`First Item in Section 2`}),(0,d.jsx)(o,{id:`4`,onAction:()=>alert(`Item 4`),children:`Second Item in Section 2`})]},`section2`)]})}),h=[`Primary`,`WithSections`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...m.input.parameters?.docs?.source}}}})))()}g();export{p as Primary,m as WithSections,h as __namedExportsOrder};