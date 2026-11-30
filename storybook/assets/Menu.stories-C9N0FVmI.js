import{j as e}from"./iframe-BmxXzLjA.js";import{I as t,S as i}from"./Collection-CtVnpjB8.js";import{A as d}from"./helpers-bINrIqMt.js";import{M as I}from"./Menu.component-8j42gNxp.js";import"./preload-helper-Dp1pzeXC.js";import"./useFocusable-Dk29lQ-w.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./displayName-CEXLPPBu.js";import"./index-SUrrfnhQ.js";import"./filterDOMProps-CeZl_uWj.js";import"./useSelectableList-DT03cQPs.js";import"./useSelectableItem-y_q_jzwQ.js";import"./usePress-C4OWLSpL.js";import"./useEvent-B5l1rQIz.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-DUK3F2RS.js";import"./context-BYfezJFk.js";import"./useDescription-BJ1LTGd3.js";import"./DOMLayoutDelegate-CDl6t064.js";import"./useCollator-DgK3aUb6.js";import"./getItemCount-BUwkC-YS.js";import"./useHover-CGcr3uBQ.js";import"./useForwardedRef-OO917c1V.js";import"./Provider-Uyn0DCoq.js";import"./useCollectionRenderer-DdfzzFCy.js";import"./useRenderProps-DfXVZoG_.js";import"./useFocusRing-Dxz801rF.js";import"./useFocusWithin-RYnZiRt7.js";import"./index-DdSpldO2.js";import"./mixins-Barr6aQo.js";import"./Divider.component-B-J__3CX.js";import"./utils-DqmNl-Il.js";const X={title:"Dropdowns/Menu/Menu",component:I,decorators:[p=>e.jsx("div",{style:{border:"var(--border)",borderRadius:"var(--radius)",padding:"1px"},children:e.jsx(p,{})})],parameters:{layout:"centered"},argTypes:{...d,onAction:{action:"onAction",description:"Called with the key of the item the user selects.",table:{category:"Events"}},selectionMode:{control:"select",options:["none","single","multiple"],description:"Whether items can be selected, and how many at once.",table:{category:"Selection"}},selectedKeys:{control:"multi-select",options:["1","2","3"],description:"Keys of the selected items (controlled).",table:{category:"Selection"}},onClose:{description:"Callback for when the menu is closed.",table:{category:"Events"}},disabledKeys:{control:"multi-select",options:["1","2","3"],description:"Keys of items that should be disabled."},shouldFocusWrap:{control:"boolean",description:"Whether focus should wrap around the menu when using the keyboard."}}},o={args:{"aria-label":"Actions",children:[e.jsx(t,{onAction:()=>alert("Item 1"),children:"Item 1"},"1"),e.jsx(t,{onAction:()=>alert("Item 2"),children:"Item 2"},"2"),e.jsx(t,{onAction:()=>alert("Item 3"),children:"Item 3"},"3")]}},n={...o,args:{"aria-label":"Actions",children:[e.jsxs(i,{title:"Section 1",children:[e.jsx(t,{onAction:()=>alert("Item 1"),children:"First Item in Section 1"},"1"),e.jsx(t,{onAction:()=>alert("Item 2"),children:"Second Item in Section 1"},"2")]},"section1"),e.jsxs(i,{title:"Section 2",children:[e.jsx(t,{onAction:()=>alert("Item 3"),children:"First Item in Section 2"},"3"),e.jsx(t,{onAction:()=>alert("Item 4"),children:"Second Item in Section 2"},"4")]},"section2")]}},Y=["Primary","WithSections"];var r,c,s;o.parameters={...o.parameters,docs:{...(r=o.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(s=(c=o.parameters)==null?void 0:c.docs)==null?void 0:s.source}}};var m,a,l;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(l=(a=n.parameters)==null?void 0:a.docs)==null?void 0:l.source}}};export{o as Primary,n as WithSections,Y as __namedExportsOrder,X as default};
