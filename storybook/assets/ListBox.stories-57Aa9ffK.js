import{p as S,j as o}from"./iframe-H3WVD6uk.js";import{j as u,f as h,A as f,a as y}from"./helpers-BnupucT2.js";import{L as x}from"./ListBox.component-BiZqQoge.js";import{S as b,I as i}from"./Collection-LmDBjkX8.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./useObjectRef-C_VEXxQR.js";import"./SSRProvider-DZakr_Zq.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFocusWithin-Cvc683vt.js";import"./useFocusable-vH-qHYxm.js";import"./usePress-Gn_2lxD0.js";import"./useLabel-B6TEX3Sp.js";import"./useLabels-B68y2Hj4.js";import"./useSelectableList-j0yQFDKm.js";import"./useSelectableItem-xzSBCWOS.js";import"./useEvent-Dsy3yV_r.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-L8L6V_iq.js";import"./context-BymdHnw9.js";import"./useDescription-azygO1fL.js";import"./DOMLayoutDelegate-D3ZSHuCx.js";import"./useCollator-CP3bTVVi.js";import"./getItemCount-DOOEWFm3.js";import"./useHover-BCVBEKgD.js";import"./useRenderProps-J9pgnvEn.js";import"./index-DrtVBOQt.js";import"./useFocusRing-BgNVHkNx.js";import"./useForwardedRef-UcVcjXeL.js";import"./useCollectionRenderer-BI8uSAME.js";import"./Provider-B7XdVQ13.js";import"./index-Dap4XM0T.js";import"./mixins-RfobH_1r.js";import"./Label.component-BcKyEU-E.js";import"./Label.context-CoTatNwu.js";import"./useListState-BMmxnQt_.js";import"./Divider.component-T_4XTw78.js";import"./utils-DqmNl-Il.js";const{fn:M}=__STORYBOOK_MODULE_TEST__,le={title:"Dropdowns/Selection/ListBox",component:x,parameters:{cssprops:{listbox:S}},argTypes:{...y,...f,...h,size:{control:"select",options:["small","medium","large","auto","full"],description:"The size of the listbox",table:{defaultValue:{summary:'"medium"'}}},label:{control:"text",description:"Visible label rendered above the listbox. Without one, set `aria-label`."},children:{control:!1}}},e={args:{"aria-label":"Categories",selectionMode:"single",defaultSelectedKeys:["news"],selectionBehavior:"toggle",children:u,onSelectionChange:M()}},t={args:{...e.args,selectionMode:"multiple",defaultSelectedKeys:["news","gaming"]}},r={args:{...e.args,children:[...u,o.jsxs(b,{title:"Section Title",children:[o.jsx(i,{id:4,children:"Option 4"}),o.jsx(i,{id:5,children:"Option 5"})]})]}},me=["Primary","MultipleSelection","WithSections"];var s,n,a;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
