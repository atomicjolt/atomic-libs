import{k as f,s as x,q as j,j as e}from"./iframe-H3WVD6uk.js";import{A as k}from"./helpers-BnupucT2.js";import{I as A}from"./IconMenu.component-DgwHkNyX.js";import{I as t,S as M}from"./Collection-LmDBjkX8.js";import{M as n}from"./MaterialIcon.component-Da9oeCz-.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./displayName-CEXLPPBu.js";import"./Popover.component-DgoShaNq.js";import"./useLabels-B68y2Hj4.js";import"./useObjectRef-C_VEXxQR.js";import"./SSRProvider-DZakr_Zq.js";import"./useLocalizedStringFormatter-B0UkXcY0.js";import"./context-BymdHnw9.js";import"./VisuallyHidden-DYze_nox.js";import"./useFocusWithin-Cvc683vt.js";import"./useFocusable-vH-qHYxm.js";import"./usePress-Gn_2lxD0.js";import"./context-CFUJpGld.js";import"./FocusScope-L8L6V_iq.js";import"./getScrollParent-BL0kfGii.js";import"./isScrollable-BSEN4xi5.js";import"./useOverlayPosition-C2tfr0EJ.js";import"./ProgressCircle.component-C9P0AMBa.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLabel-B6TEX3Sp.js";import"./useNumberFormatter-XNnQxqDM.js";import"./NumberFormatter-DNR9MAW-.js";import"./index-Dap4XM0T.js";import"./useRenderProps-J9pgnvEn.js";import"./index-DrtVBOQt.js";import"./colors-PU9nFmCW.js";import"./useCloseOnScroll-DqtFUCCp.js";import"./useOverlayTriggerState-DaTPCLMQ.js";import"./PressResponder-BcMJkbMc.js";import"./useForwardedRef-UcVcjXeL.js";import"./Popover.context-CDDrEYwu.js";import"./MenuTrigger-BU_Vt7UP.js";import"./useMenuTrigger-DLCLI_IZ.js";import"./useSelectableItem-xzSBCWOS.js";import"./useEvent-Dsy3yV_r.js";import"./scrollIntoView-DuDju04b.js";import"./useDescription-azygO1fL.js";import"./useOverlayTrigger-Bn9uOuJK.js";import"./Provider-B7XdVQ13.js";import"./Menu.component-C2AFxWcV.js";import"./useSelectableList-j0yQFDKm.js";import"./DOMLayoutDelegate-D3ZSHuCx.js";import"./useCollator-CP3bTVVi.js";import"./getItemCount-DOOEWFm3.js";import"./useHover-BCVBEKgD.js";import"./useCollectionRenderer-BI8uSAME.js";import"./useFocusRing-BgNVHkNx.js";import"./mixins-RfobH_1r.js";import"./Divider.component-T_4XTw78.js";import"./utils-DqmNl-Il.js";import"./IconButton.component-2GZSRuYC.js";import"./BaseButton-EUXC5BjT.js";import"./useButton-BpPo_shQ.js";import"./useLink-BV-bbI6Z.js";import"./Loading.context-DKyRGiaj.js";import"./SpinnerLoader.component-BbmRvW88.js";import"./Spinner.component-CJMb-skB.js";import"./Loader.component-BWDQYNrM.js";import"./Flex.component-DlCLhnK-.js";import"./layout-Dd7m2B0D.js";import"./Checkmark.component-BNmLSqDt.js";import"./Icons.styles-D3IN7Y91.js";const Le={title:"Dropdowns/Menu/IconMenu",component:A,parameters:{layout:"centered",cssprops:{dropdown:j,menu:x,button:f}},argTypes:{buttonVariant:{control:"select",options:["border","ghost","primary","secondary","link","error","success","inverted","content"],description:"Variant of the trigger button.",table:{defaultValue:{summary:'"border"'}}},icon:{table:{defaultValue:{summary:'"more_vert"'}}},size:{table:{defaultValue:{summary:'"medium"'}}},iconVariant:{control:"select",options:["default","outlined","round","sharp","two-tone"]},children:{control:!1},"aria-label":{...k["aria-label"],description:"Accessible label for the icon-only trigger button and the menu."},onAction:{action:"onAction",description:"Called with the key of the item the user selects.",table:{category:"Events"}},onClose:{description:"Callback for when the menu is closed.",table:{category:"Events"}},onOpenChange:{description:"Callback for when the menu is opened or closed.",table:{category:"Events"}},isOpen:{control:"boolean",description:"Control the open state of the menu externally."},defaultOpen:{control:"boolean",description:"Whether the menu is open by default."},disabledKeys:{control:"multi-select",options:["item1","item2","item3"],description:"Keys of items that should be disabled."}}},r={args:{"aria-label":"More options",children:[e.jsx(t,{id:"item1",onAction:()=>alert("Item 1"),children:"Item 1"},"item1"),e.jsx(t,{id:"item2",onAction:()=>alert("Item 2"),children:"Item 2"},"item2"),e.jsx(t,{id:"item3",onAction:()=>alert("Item 3"),children:"Item 3"},"item3")]}},o={args:{...r.args,children:[e.jsx(t,{children:"Item 1"},"item1"),e.jsx(t,{children:"Item 2"},"item2"),e.jsxs(M,{children:[e.jsx(t,{children:"Item 3"},"item3"),e.jsx(t,{children:"Item 4"},"item4")]},"section")]}},i={args:{...r.args,children:[e.jsxs(t,{children:[e.jsx(n,{icon:"edit"}),"Edit"]},"item1"),e.jsxs(t,{children:[e.jsx(n,{icon:"delete"}),"Delete"]},"item2"),e.jsxs(t,{children:[e.jsx(n,{icon:"archive"}),"Archive"]},"item3")]}},m={args:{...r.args,disabledKeys:["item2"]}},Re=["Primary","WithSections","WithIcons","DisabledItems"];var s,a,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(c=(a=r.parameters)==null?void 0:a.docs)==null?void 0:c.source}}};var p,l,d;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: [<Item key="item1">Item 1</Item>, <Item key="item2">Item 2</Item>, <Section key="section">
        <Item key="item3">Item 3</Item>
        <Item key="item4">Item 4</Item>
      </Section>]
  }
}`,...(d=(l=o.parameters)==null?void 0:l.docs)==null?void 0:d.source}}};var I,h,u;i.parameters={...i.parameters,docs:{...(I=i.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(u=(h=i.parameters)==null?void 0:h.docs)==null?void 0:u.source}}};var y,b,g;m.parameters={...m.parameters,docs:{...(y=m.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    disabledKeys: ["item2"]
  }
}`,...(g=(b=m.parameters)==null?void 0:b.docs)==null?void 0:g.source}}};export{m as DisabledItems,r as Primary,i as WithIcons,o as WithSections,Re as __namedExportsOrder,Le as default};
