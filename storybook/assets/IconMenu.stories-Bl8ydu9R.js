import{k as f,s as x,q as j,j as e}from"./iframe-DgEIgRJL.js";import{A as k}from"./helpers-DY66x9ht.js";import{I as A}from"./IconMenu.component-CNGzKAP0.js";import{I as t,S as M}from"./Collection-XTs81Cnz.js";import{M as n}from"./MaterialIcon.component-I3-mJHvq.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./displayName-CEXLPPBu.js";import"./MenuTrigger-BRgQBVlX.js";import"./useMenuTrigger-B0LfUIZ0.js";import"./useObjectRef-Cymapdz8.js";import"./SSRProvider-DD5VVKJU.js";import"./useFocusable-BuTTYO6D.js";import"./useSelectableItem-71VwbIvQ.js";import"./usePress-BwDkhkxs.js";import"./useEvent-BJNsTYCQ.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-BwKq_1OF.js";import"./context-EXcZGYq1.js";import"./useDescription-V1Qi_xcy.js";import"./useLocalizedStringFormatter-CCvumRy5.js";import"./useOverlayTrigger-DL1U9Mvh.js";import"./useCloseOnScroll-OyitY4D-.js";import"./PressResponder-ByAJyko8.js";import"./Provider-CM1m_3Po.js";import"./Popover.context-DYXUkVpA.js";import"./index-B3MjBKOG.js";import"./Menu.component-UuTU30hr.js";import"./index-Biy0CUoC.js";import"./filterDOMProps-CeZl_uWj.js";import"./useSelectableList-WoQ4il3X.js";import"./DOMLayoutDelegate-D4fxJCyC.js";import"./useCollator-LNMnIoWq.js";import"./getItemCount-BH_bRvhb.js";import"./useHover-741yKCJZ.js";import"./useForwardedRef-DGEZx_LS.js";import"./useCollectionRenderer-DcwtReUH.js";import"./useRenderProps-iztx6gid.js";import"./useFocusRing-BGbkkkuE.js";import"./useFocusWithin-DIW6wNL4.js";import"./mixins-DwVyx3XF.js";import"./Divider.component-DEF4f3yT.js";import"./utils-DqmNl-Il.js";import"./context-2J632TEA.js";import"./getScrollParent-BL0kfGii.js";import"./useOverlayTriggerState-BYC_zjod.js";import"./IconButton.component-DDZkRKxl.js";import"./BaseButton-yrWz_9zZ.js";import"./useButton-DJxzHwCK.js";import"./useLink-B-5lFmx0.js";import"./Loading.context-CtSbd-3c.js";import"./SpinnerLoader.component-dTSh5ciI.js";import"./Loader.component-B99t_0s7.js";import"./Flex.component-DnI0BI93.js";import"./layout-Dd7m2B0D.js";import"./Checkmark.component-CInm2FMM.js";import"./Spinner.component-BrFlUGtV.js";import"./ProgressCircle.component-CTdLpa3O.js";import"./useLabel-C-7vBHBj.js";import"./useLabels-DIVqcXgp.js";import"./useNumberFormatter-DZILMUMk.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Popover.component-iilTS05v.js";import"./VisuallyHidden-CO8s4oM6.js";import"./useOverlayPosition-CnQHBlyc.js";import"./Icons.styles-ic8cRInP.js";const Le={title:"Dropdowns/Menu/IconMenu",component:A,parameters:{layout:"centered",cssprops:{dropdown:j,menu:x,button:f}},argTypes:{buttonVariant:{control:"select",options:["border","ghost","primary","secondary","link","error","success","inverted","content"],description:"Variant of the trigger button.",table:{defaultValue:{summary:'"border"'}}},icon:{table:{defaultValue:{summary:'"more_vert"'}}},size:{table:{defaultValue:{summary:'"medium"'}}},iconVariant:{control:"select",options:["default","outlined","round","sharp","two-tone"]},children:{control:!1},"aria-label":{...k["aria-label"],description:"Accessible label for the icon-only trigger button and the menu."},onAction:{action:"onAction",description:"Called with the key of the item the user selects.",table:{category:"Events"}},onClose:{description:"Callback for when the menu is closed.",table:{category:"Events"}},onOpenChange:{description:"Callback for when the menu is opened or closed.",table:{category:"Events"}},isOpen:{control:"boolean",description:"Control the open state of the menu externally."},defaultOpen:{control:"boolean",description:"Whether the menu is open by default."},disabledKeys:{control:"multi-select",options:["item1","item2","item3"],description:"Keys of items that should be disabled."}}},r={args:{"aria-label":"More options",children:[e.jsx(t,{id:"item1",onAction:()=>alert("Item 1"),children:"Item 1"},"item1"),e.jsx(t,{id:"item2",onAction:()=>alert("Item 2"),children:"Item 2"},"item2"),e.jsx(t,{id:"item3",onAction:()=>alert("Item 3"),children:"Item 3"},"item3")]}},o={args:{...r.args,children:[e.jsx(t,{children:"Item 1"},"item1"),e.jsx(t,{children:"Item 2"},"item2"),e.jsxs(M,{children:[e.jsx(t,{children:"Item 3"},"item3"),e.jsx(t,{children:"Item 4"},"item4")]},"section")]}},i={args:{...r.args,children:[e.jsxs(t,{children:[e.jsx(n,{icon:"edit"}),"Edit"]},"item1"),e.jsxs(t,{children:[e.jsx(n,{icon:"delete"}),"Delete"]},"item2"),e.jsxs(t,{children:[e.jsx(n,{icon:"archive"}),"Archive"]},"item3")]}},m={args:{...r.args,disabledKeys:["item2"]}},Re=["Primary","WithSections","WithIcons","DisabledItems"];var s,a,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
