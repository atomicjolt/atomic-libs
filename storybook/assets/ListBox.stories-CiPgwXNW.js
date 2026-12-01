import{p as S,j as o}from"./iframe-ec9B4GQv.js";import{j as u,f as h,A as f,a as y}from"./helpers-Bkjsamof.js";import{S as x,I as i}from"./Collection-DBNPPRSX.js";import{L as b}from"./ListBox.component-VkzJMsDF.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./useFocusable-kqOf9hCg.js";import"./useObjectRef-BWKPmz46.js";import"./SSRProvider-DOF0XmQ2.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFocusWithin-Clk-oMPR.js";import"./usePress-CYHIjFyA.js";import"./useLabel-CwEQBRol.js";import"./useLabels-BYAFS1HK.js";import"./useSelectableList-CnKsMKEM.js";import"./useSelectableItem-DKPxnn6P.js";import"./useEvent-CuPcWaY2.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-B5l8jgnF.js";import"./context-DbTLF7vv.js";import"./useDescription-wOjuRDig.js";import"./DOMLayoutDelegate-a6SKhEsw.js";import"./useCollator-tYNEjfLU.js";import"./getItemCount-BR7BM8c-.js";import"./useHover-CNAeNfER.js";import"./useRenderProps-Bc8VOaF3.js";import"./index-CBjKvOJ2.js";import"./useFocusRing-CNWKjXiJ.js";import"./useForwardedRef-PBrrOCZg.js";import"./useCollectionRenderer-DUIBmA2V.js";import"./Provider-C7jzY-D7.js";import"./index-BF9GtI8q.js";import"./mixins-hFhjTf_P.js";import"./Label.component-CkySeA_g.js";import"./Label.context-C39nZnWs.js";import"./useListState-Cqrl1dpD.js";import"./Divider.component-Cc4k_iiG.js";import"./utils-DqmNl-Il.js";const{fn:M}=__STORYBOOK_MODULE_TEST__,le={title:"Dropdowns/Selection/ListBox",component:b,parameters:{cssprops:{listbox:S}},argTypes:{...y,...f,...h,size:{control:"select",options:["small","medium","large","auto","full"],description:"The size of the listbox",table:{defaultValue:{summary:'"medium"'}}},label:{control:"text",description:"Visible label rendered above the listbox. Without one, set `aria-label`."},children:{control:!1}}},e={args:{"aria-label":"Categories",selectionMode:"single",defaultSelectedKeys:["news"],selectionBehavior:"toggle",children:u,onSelectionChange:M()}},t={args:{...e.args,selectionMode:"multiple",defaultSelectedKeys:["news","gaming"]}},r={args:{...e.args,children:[...u,o.jsxs(x,{title:"Section Title",children:[o.jsx(i,{id:4,children:"Option 4"}),o.jsx(i,{id:5,children:"Option 5"})]})]}},me=["Primary","MultipleSelection","WithSections"];var s,n,a;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
