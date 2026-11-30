import{k as f,s as x,q as j,j as e}from"./iframe-Bo9xiwL-.js";import{A as k}from"./helpers-C4kCQ-u3.js";import{I as A}from"./IconMenu.component-VLv6c4Pq.js";import{I as t,S as M}from"./Collection-C9Ob6ciQ.js";import{M as n}from"./MaterialIcon.component-CCYJj4ZX.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./displayName-CEXLPPBu.js";import"./MenuTrigger-A5N0GaD5.js";import"./useMenuTrigger-aA8VnVTJ.js";import"./useObjectRef-DiUC--kx.js";import"./SSRProvider-eu_FXDRm.js";import"./useFocusable-DgXTnOD6.js";import"./useSelectableItem-Dxy0auvR.js";import"./usePress-DRtqilon.js";import"./useEvent-ClQgNHFx.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-BFQV0GLS.js";import"./context-Bv5OJANc.js";import"./useDescription-F5Y6Znk6.js";import"./useLocalizedStringFormatter-BjNPL43o.js";import"./useOverlayTrigger-B4sB3__D.js";import"./useCloseOnScroll-D0zHaDUS.js";import"./PressResponder-CnPginHh.js";import"./Provider-CbXv9H5K.js";import"./Popover.context-C_Df6n0d.js";import"./index-CqrU4GCL.js";import"./Menu.component-_6JcQd3e.js";import"./index-B_9Z6Wt9.js";import"./filterDOMProps-CeZl_uWj.js";import"./useSelectableList-BK8NjNZs.js";import"./DOMLayoutDelegate-DtoFeR18.js";import"./useCollator-60cur19X.js";import"./getItemCount-D6AQsImg.js";import"./useHover-Fbg3b8CC.js";import"./useForwardedRef-guisFsbe.js";import"./useCollectionRenderer-DB529uqn.js";import"./useRenderProps-BnlTWYGw.js";import"./useFocusRing-aqU-DO8j.js";import"./useFocusWithin-CjccIMhh.js";import"./mixins-CHsKzAQl.js";import"./Divider.component-BD9GLj0c.js";import"./utils-DqmNl-Il.js";import"./context-BzKcE3kN.js";import"./getScrollParent-BL0kfGii.js";import"./useOverlayTriggerState-DbLpP5Tx.js";import"./IconButton.component-VFNqY6e1.js";import"./BaseButton-DMq3r57k.js";import"./useButton-DXLq_q2O.js";import"./useLink-B405196K.js";import"./Loading.context-9rk1PD52.js";import"./SpinnerLoader.component-DMevpmd9.js";import"./Spinner.component-Cz9Dkhn1.js";import"./ProgressCircle.component-iLrzvzYu.js";import"./useLabel-CFEzDy-f.js";import"./useLabels-UgNW6Qir.js";import"./useNumberFormatter-Bv5cI3Hx.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Loader.component-CZAx7Zis.js";import"./Flex.component-B_mOAHkw.js";import"./layout-Dd7m2B0D.js";import"./Checkmark.component-C4JLrpVy.js";import"./Popover.component-dBYd8C5c.js";import"./VisuallyHidden-BPl4VZ5O.js";import"./useOverlayPosition-IPm7wP3i.js";import"./Icons.styles-BvoOCAlB.js";const Le={title:"Dropdowns/Menu/IconMenu",component:A,parameters:{layout:"centered",cssprops:{dropdown:j,menu:x,button:f}},argTypes:{buttonVariant:{control:"select",options:["border","ghost","primary","secondary","link","error","success","inverted","content"],description:"Variant of the trigger button.",table:{defaultValue:{summary:'"border"'}}},icon:{table:{defaultValue:{summary:'"more_vert"'}}},size:{table:{defaultValue:{summary:'"medium"'}}},iconVariant:{control:"select",options:["default","outlined","round","sharp","two-tone"]},children:{control:!1},"aria-label":{...k["aria-label"],description:"Accessible label for the icon-only trigger button and the menu."},onAction:{action:"onAction",description:"Called with the key of the item the user selects.",table:{category:"Events"}},onClose:{description:"Callback for when the menu is closed.",table:{category:"Events"}},onOpenChange:{description:"Callback for when the menu is opened or closed.",table:{category:"Events"}},isOpen:{control:"boolean",description:"Control the open state of the menu externally."},defaultOpen:{control:"boolean",description:"Whether the menu is open by default."},disabledKeys:{control:"multi-select",options:["item1","item2","item3"],description:"Keys of items that should be disabled."}}},r={args:{"aria-label":"More options",children:[e.jsx(t,{id:"item1",onAction:()=>alert("Item 1"),children:"Item 1"},"item1"),e.jsx(t,{id:"item2",onAction:()=>alert("Item 2"),children:"Item 2"},"item2"),e.jsx(t,{id:"item3",onAction:()=>alert("Item 3"),children:"Item 3"},"item3")]}},o={args:{...r.args,children:[e.jsx(t,{children:"Item 1"},"item1"),e.jsx(t,{children:"Item 2"},"item2"),e.jsxs(M,{children:[e.jsx(t,{children:"Item 3"},"item3"),e.jsx(t,{children:"Item 4"},"item4")]},"section")]}},i={args:{...r.args,children:[e.jsxs(t,{children:[e.jsx(n,{icon:"edit"}),"Edit"]},"item1"),e.jsxs(t,{children:[e.jsx(n,{icon:"delete"}),"Delete"]},"item2"),e.jsxs(t,{children:[e.jsx(n,{icon:"archive"}),"Archive"]},"item3")]}},m={args:{...r.args,disabledKeys:["item2"]}},Re=["Primary","WithSections","WithIcons","DisabledItems"];var s,a,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
