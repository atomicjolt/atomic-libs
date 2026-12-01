import{k as f,s as x,q as j,j as e}from"./iframe-ec9B4GQv.js";import{A as k}from"./helpers-Bkjsamof.js";import{I as A}from"./IconMenu.component-jvOpiaqo.js";import{I as t,S as M}from"./Collection-DBNPPRSX.js";import{M as n}from"./MaterialIcon.component-DIzBeq7t.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./displayName-CEXLPPBu.js";import"./MenuTrigger-DM7dTnoL.js";import"./useMenuTrigger-4hIBCpLI.js";import"./useObjectRef-BWKPmz46.js";import"./SSRProvider-DOF0XmQ2.js";import"./useFocusable-kqOf9hCg.js";import"./useSelectableItem-DKPxnn6P.js";import"./usePress-CYHIjFyA.js";import"./useEvent-CuPcWaY2.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-B5l8jgnF.js";import"./context-DbTLF7vv.js";import"./useDescription-wOjuRDig.js";import"./useLocalizedStringFormatter-mjH2n0Qf.js";import"./useOverlayTrigger-DG8e4tWX.js";import"./useCloseOnScroll-SHTsNr90.js";import"./PressResponder-C9GUF_1_.js";import"./Provider-C7jzY-D7.js";import"./Popover.context-CjU2XTDl.js";import"./index-BF9GtI8q.js";import"./Menu.component-CroS3WMA.js";import"./index-CBjKvOJ2.js";import"./filterDOMProps-CeZl_uWj.js";import"./useSelectableList-CnKsMKEM.js";import"./DOMLayoutDelegate-a6SKhEsw.js";import"./useCollator-tYNEjfLU.js";import"./getItemCount-BR7BM8c-.js";import"./useHover-CNAeNfER.js";import"./useForwardedRef-PBrrOCZg.js";import"./useCollectionRenderer-DUIBmA2V.js";import"./useRenderProps-Bc8VOaF3.js";import"./useFocusRing-CNWKjXiJ.js";import"./useFocusWithin-Clk-oMPR.js";import"./mixins-hFhjTf_P.js";import"./Divider.component-Cc4k_iiG.js";import"./utils-DqmNl-Il.js";import"./context-WCM19A6C.js";import"./getScrollParent-BL0kfGii.js";import"./useOverlayTriggerState-NBZLcmc8.js";import"./IconButton.component-CAe5SA8p.js";import"./BaseButton-CfIOhegq.js";import"./useButton-Ogjlf_JQ.js";import"./useLink-BBvlQ6Mc.js";import"./Loading.context-DmqOMZp-.js";import"./SpinnerLoader.component-B9WfDeUf.js";import"./Loader.component-DEgh0XB8.js";import"./Flex.component-oSndixDD.js";import"./layout-Dd7m2B0D.js";import"./Checkmark.component-D-ZhrqG3.js";import"./Spinner.component-Bl7NhJPV.js";import"./ProgressCircle.component-BnzjFWTs.js";import"./useLabel-CwEQBRol.js";import"./useLabels-BYAFS1HK.js";import"./useNumberFormatter-Co6uPhD7.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Popover.component-DJ-62m9l.js";import"./VisuallyHidden-BP0Tj2h0.js";import"./useOverlayPosition-CD5zFVF8.js";import"./Icons.styles-lAUpXTeI.js";const Le={title:"Dropdowns/Menu/IconMenu",component:A,parameters:{layout:"centered",cssprops:{dropdown:j,menu:x,button:f}},argTypes:{buttonVariant:{control:"select",options:["border","ghost","primary","secondary","link","error","success","inverted","content"],description:"Variant of the trigger button.",table:{defaultValue:{summary:'"border"'}}},icon:{table:{defaultValue:{summary:'"more_vert"'}}},size:{table:{defaultValue:{summary:'"medium"'}}},iconVariant:{control:"select",options:["default","outlined","round","sharp","two-tone"]},children:{control:!1},"aria-label":{...k["aria-label"],description:"Accessible label for the icon-only trigger button and the menu."},onAction:{action:"onAction",description:"Called with the key of the item the user selects.",table:{category:"Events"}},onClose:{description:"Callback for when the menu is closed.",table:{category:"Events"}},onOpenChange:{description:"Callback for when the menu is opened or closed.",table:{category:"Events"}},isOpen:{control:"boolean",description:"Control the open state of the menu externally."},defaultOpen:{control:"boolean",description:"Whether the menu is open by default."},disabledKeys:{control:"multi-select",options:["item1","item2","item3"],description:"Keys of items that should be disabled."}}},r={args:{"aria-label":"More options",children:[e.jsx(t,{id:"item1",onAction:()=>alert("Item 1"),children:"Item 1"},"item1"),e.jsx(t,{id:"item2",onAction:()=>alert("Item 2"),children:"Item 2"},"item2"),e.jsx(t,{id:"item3",onAction:()=>alert("Item 3"),children:"Item 3"},"item3")]}},o={args:{...r.args,children:[e.jsx(t,{children:"Item 1"},"item1"),e.jsx(t,{children:"Item 2"},"item2"),e.jsxs(M,{children:[e.jsx(t,{children:"Item 3"},"item3"),e.jsx(t,{children:"Item 4"},"item4")]},"section")]}},i={args:{...r.args,children:[e.jsxs(t,{children:[e.jsx(n,{icon:"edit"}),"Edit"]},"item1"),e.jsxs(t,{children:[e.jsx(n,{icon:"delete"}),"Delete"]},"item2"),e.jsxs(t,{children:[e.jsx(n,{icon:"archive"}),"Archive"]},"item3")]}},m={args:{...r.args,disabledKeys:["item2"]}},Re=["Primary","WithSections","WithIcons","DisabledItems"];var s,a,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
