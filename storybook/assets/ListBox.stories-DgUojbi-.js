import{p as S,j as o}from"./iframe-D0sFwd4Q.js";import{j as u,f as h,A as f,a as y}from"./helpers-DzPrqJf5.js";import{L as x}from"./ListBox.component-DP1oR6wI.js";import{S as b,I as i}from"./Collection-D5sVd7gR.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./useObjectRef-B8wPKGbw.js";import"./SSRProvider-BapxASXZ.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFocusWithin-bE1tGCOZ.js";import"./useFocusable-ACmZm6Qh.js";import"./usePress-B1nXpcjU.js";import"./useLabel-BP6BYAUm.js";import"./useLabels-DkTDneLt.js";import"./useSelectableList-C7ZagkR7.js";import"./useSelectableItem-DjI2ipQ9.js";import"./useEvent-DAt_CJk_.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-BkLRj1jk.js";import"./context-AWuOsNBq.js";import"./useDescription-BxL-7RTX.js";import"./DOMLayoutDelegate-DQo0JKcJ.js";import"./useCollator-KTSnThex.js";import"./getItemCount-fqkT1HnW.js";import"./useHover-B101mUsK.js";import"./useRenderProps-BpXcgCx_.js";import"./index-DbsiEl6S.js";import"./useFocusRing-D4iHP4dN.js";import"./useForwardedRef-mPlgc-ts.js";import"./useCollectionRenderer-D5hPPVMj.js";import"./Provider-PDbhjlwx.js";import"./index-CVbAdm-P.js";import"./mixins-DOXUOub5.js";import"./Label.component-D27nUpTN.js";import"./Label.context-CnfxrhC7.js";import"./useListState-EixK-FhY.js";import"./Divider.component-B3y_g1HI.js";import"./utils-DqmNl-Il.js";const{fn:M}=__STORYBOOK_MODULE_TEST__,le={title:"Dropdowns/Selection/ListBox",component:x,parameters:{cssprops:{listbox:S}},argTypes:{...y,...f,...h,size:{control:"select",options:["small","medium","large","auto","full"],description:"The size of the listbox",table:{defaultValue:{summary:'"medium"'}}},label:{control:"text",description:"Visible label rendered above the listbox. Without one, set `aria-label`."},children:{control:!1}}},e={args:{"aria-label":"Categories",selectionMode:"single",defaultSelectedKeys:["news"],selectionBehavior:"toggle",children:u,onSelectionChange:M()}},t={args:{...e.args,selectionMode:"multiple",defaultSelectedKeys:["news","gaming"]}},r={args:{...e.args,children:[...u,o.jsxs(b,{title:"Section Title",children:[o.jsx(i,{id:4,children:"Option 4"}),o.jsx(i,{id:5,children:"Option 5"})]})]}},me=["Primary","MultipleSelection","WithSections"];var s,n,a;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
