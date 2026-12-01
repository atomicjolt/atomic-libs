import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-D2iqttqn.js";import{a as n,r,t as i}from"./Collection-DJ7gRSif.js";import{n as a,t as o}from"./Menu.component-Bgz5Mvd4.js";import{t as s,w as c}from"./helpers-wzDJOMcT.js";var l,u,d,f,p;function m(){return(m=e((()=>{a(),n(),c(),l=t(),u={title:`Actions/Menus/Menu`,component:o,decorators:[e=>(0,l.jsx)(`div`,{style:{border:`var(--border)`,borderRadius:`var(--radius)`,padding:`1px`},children:(0,l.jsx)(e,{})})],parameters:{layout:`centered`},argTypes:{...s,onAction:{action:`onAction`,description:`Called with the key of the item the user selects.`,table:{category:`Events`}},selectionMode:{control:`select`,options:[`none`,`single`,`multiple`],description:`Whether items can be selected, and how many at once.`,table:{category:`Selection`}},selectedKeys:{control:`multi-select`,options:[`1`,`2`,`3`],description:`Keys of the selected items (controlled).`,table:{category:`Selection`}},onClose:{description:`Callback for when the menu is closed.`,table:{category:`Events`}},disabledKeys:{control:`multi-select`,options:[`1`,`2`,`3`],description:`Keys of items that should be disabled.`},shouldFocusWrap:{control:`boolean`,description:`Whether focus should wrap around the menu when using the keyboard.`}}},d={args:{"aria-label":`Actions`,children:[(0,l.jsx)(i,{onAction:()=>alert(`Item 1`),children:`Item 1`},`1`),(0,l.jsx)(i,{onAction:()=>alert(`Item 2`),children:`Item 2`},`2`),(0,l.jsx)(i,{onAction:()=>alert(`Item 3`),children:`Item 3`},`3`)]}},f={...d,args:{"aria-label":`Actions`,children:[(0,l.jsxs)(r,{title:`Section 1`,children:[(0,l.jsx)(i,{onAction:()=>alert(`Item 1`),children:`First Item in Section 1`},`1`),(0,l.jsx)(i,{onAction:()=>alert(`Item 2`),children:`Second Item in Section 1`},`2`)]},`section1`),(0,l.jsxs)(r,{title:`Section 2`,children:[(0,l.jsx)(i,{onAction:()=>alert(`Item 3`),children:`First Item in Section 2`},`3`),(0,l.jsx)(i,{onAction:()=>alert(`Item 4`),children:`Second Item in Section 2`},`4`)]},`section2`)]}},p=[`Primary`,`WithSections`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    "aria-label": "Actions",
    children: [<Item key="1" onAction={() => alert("Item 1")}>
        Item 1
      </Item>, <Item key="2" onAction={() => alert("Item 2")}>
        Item 2
      </Item>, <Item key="3" onAction={() => alert("Item 3")}>
        Item 3
      </Item>]
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  ...Primary,
  args: {
    "aria-label": "Actions",
    children: [<Section key="section1" title="Section 1">
        <Item key="1" onAction={() => alert("Item 1")}>
          First Item in Section 1
        </Item>
        <Item key="2" onAction={() => alert("Item 2")}>
          Second Item in Section 1
        </Item>
      </Section>, <Section key="section2" title="Section 2">
        <Item key="3" onAction={() => alert("Item 3")}>
          First Item in Section 2
        </Item>
        <Item key="4" onAction={() => alert("Item 4")}>
          Second Item in Section 2
        </Item>
      </Section>]
  }
}`,...f.parameters?.docs?.source}}}})))()}m();export{d as Primary,f as WithSections,p as __namedExportsOrder,u as default};