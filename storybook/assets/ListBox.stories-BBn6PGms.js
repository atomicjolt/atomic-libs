import{p as S,j as o}from"./iframe-DgEIgRJL.js";import{j as u,f as h,A as f,a as y}from"./helpers-DY66x9ht.js";import{L as x}from"./ListBox.component-D0SlJ5j2.js";import{S as b,I as i}from"./Collection-XTs81Cnz.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./useObjectRef-Cymapdz8.js";import"./SSRProvider-DD5VVKJU.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFocusWithin-DIW6wNL4.js";import"./useFocusable-BuTTYO6D.js";import"./usePress-BwDkhkxs.js";import"./useLabel-C-7vBHBj.js";import"./useLabels-DIVqcXgp.js";import"./useSelectableList-WoQ4il3X.js";import"./useSelectableItem-71VwbIvQ.js";import"./useEvent-BJNsTYCQ.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-BwKq_1OF.js";import"./context-EXcZGYq1.js";import"./useDescription-V1Qi_xcy.js";import"./DOMLayoutDelegate-D4fxJCyC.js";import"./useCollator-LNMnIoWq.js";import"./getItemCount-BH_bRvhb.js";import"./useHover-741yKCJZ.js";import"./useRenderProps-iztx6gid.js";import"./index-Biy0CUoC.js";import"./useFocusRing-BGbkkkuE.js";import"./useForwardedRef-DGEZx_LS.js";import"./useCollectionRenderer-DcwtReUH.js";import"./Provider-CM1m_3Po.js";import"./index-B3MjBKOG.js";import"./mixins-DwVyx3XF.js";import"./Label.component-Bp5D33U1.js";import"./Label.context-C-fp9Scu.js";import"./useListState-CVfC2UCZ.js";import"./Divider.component-DEF4f3yT.js";import"./utils-DqmNl-Il.js";const{fn:M}=__STORYBOOK_MODULE_TEST__,le={title:"Dropdowns/Selection/ListBox",component:x,parameters:{cssprops:{listbox:S}},argTypes:{...y,...f,...h,size:{control:"select",options:["small","medium","large","auto","full"],description:"The size of the listbox",table:{defaultValue:{summary:'"medium"'}}},label:{control:"text",description:"Visible label rendered above the listbox. Without one, set `aria-label`."},children:{control:!1}}},e={args:{"aria-label":"Categories",selectionMode:"single",defaultSelectedKeys:["news"],selectionBehavior:"toggle",children:u,onSelectionChange:M()}},t={args:{...e.args,selectionMode:"multiple",defaultSelectedKeys:["news","gaming"]}},r={args:{...e.args,children:[...u,o.jsxs(b,{title:"Section Title",children:[o.jsx(i,{id:4,children:"Option 4"}),o.jsx(i,{id:5,children:"Option 5"})]})]}},me=["Primary","MultipleSelection","WithSections"];var s,n,a;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    "aria-label": "Categories",
    selectionMode: "single",
    defaultSelectedKeys: ["news"],
    selectionBehavior: "toggle",
    children: MultiSelectItemChildren,
    onSelectionChange: fn()
  }
}`,...(a=(n=e.parameters)==null?void 0:n.docs)==null?void 0:a.source}}};var l,m,p;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    selectionMode: "multiple",
    defaultSelectedKeys: ["news", "gaming"]
  }
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var c,d,g;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: [...MultiSelectItemChildren, <Section title="Section Title">
        <Item id={4}>Option 4</Item>
        <Item id={5}>Option 5</Item>
      </Section>]
  }
}`,...(g=(d=r.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};export{t as MultipleSelection,e as Primary,r as WithSections,me as __namedExportsOrder,le as default};
