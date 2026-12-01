import{j as e,r as v}from"./iframe-H3WVD6uk.js";import{i as x}from"./helpers-BnupucT2.js";import{M as P}from"./MenuTrigger-BU_Vt7UP.js";import{P as n}from"./Popover.component-DgoShaNq.js";import{I as o}from"./Collection-LmDBjkX8.js";import{B as f}from"./Button.component-BjqYmABa.js";import{M as R}from"./Menu.component-C2AFxWcV.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./useMenuTrigger-DLCLI_IZ.js";import"./useObjectRef-C_VEXxQR.js";import"./SSRProvider-DZakr_Zq.js";import"./useFocusable-vH-qHYxm.js";import"./useSelectableItem-xzSBCWOS.js";import"./usePress-Gn_2lxD0.js";import"./useEvent-Dsy3yV_r.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-L8L6V_iq.js";import"./context-BymdHnw9.js";import"./useDescription-azygO1fL.js";import"./useLocalizedStringFormatter-B0UkXcY0.js";import"./useOverlayTrigger-Bn9uOuJK.js";import"./useCloseOnScroll-DqtFUCCp.js";import"./PressResponder-BcMJkbMc.js";import"./Provider-B7XdVQ13.js";import"./Popover.context-CDDrEYwu.js";import"./index-Dap4XM0T.js";import"./context-CFUJpGld.js";import"./useFocusWithin-Cvc683vt.js";import"./getScrollParent-BL0kfGii.js";import"./useOverlayTriggerState-DaTPCLMQ.js";import"./useLabels-B68y2Hj4.js";import"./VisuallyHidden-DYze_nox.js";import"./useOverlayPosition-C2tfr0EJ.js";import"./ProgressCircle.component-C9P0AMBa.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLabel-B6TEX3Sp.js";import"./useNumberFormatter-XNnQxqDM.js";import"./NumberFormatter-DNR9MAW-.js";import"./useRenderProps-J9pgnvEn.js";import"./index-DrtVBOQt.js";import"./colors-PU9nFmCW.js";import"./useForwardedRef-UcVcjXeL.js";import"./BaseButton-EUXC5BjT.js";import"./mixins-RfobH_1r.js";import"./useFocusRing-BgNVHkNx.js";import"./useButton-BpPo_shQ.js";import"./useLink-BV-bbI6Z.js";import"./Loading.context-DKyRGiaj.js";import"./SpinnerLoader.component-BbmRvW88.js";import"./Spinner.component-CJMb-skB.js";import"./Loader.component-BWDQYNrM.js";import"./Flex.component-DlCLhnK-.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BNmLSqDt.js";import"./displayName-CEXLPPBu.js";import"./useSelectableList-j0yQFDKm.js";import"./DOMLayoutDelegate-D3ZSHuCx.js";import"./useCollator-CP3bTVVi.js";import"./getItemCount-DOOEWFm3.js";import"./useHover-BCVBEKgD.js";import"./useCollectionRenderer-BI8uSAME.js";import"./Divider.component-T_4XTw78.js";const ke={title:"Overlays/Popover",component:n,parameters:{layout:"centered"},argTypes:{offset:{control:"number",description:"The distance in pixels between the popover and the target element.",table:{defaultValue:{summary:"8"}}},variant:{control:"select",options:["listbox","menu","datepicker"]},isOpen:{control:"boolean",description:"Whether the popover is open or not. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself (see the Standalone story)."},defaultOpen:{control:"boolean",description:"Whether the popover is open by default. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself.",table:{defaultValue:{summary:"false"}}},placement:{...x.placement,table:{defaultValue:{summary:'"bottom"'}}}}},t={render:i=>e.jsxs(P,{children:[e.jsx(f,{children:"Press Me"}),e.jsx(n,{...i,children:e.jsxs(R,{children:[e.jsx(o,{children:"Item 1"}),e.jsx(o,{children:"Item 2"}),e.jsx(o,{children:"Item 3"})]})})]}),args:{}},r={render:function(h){const p=v.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(f,{ref:p,children:"Trigger"}),e.jsx(n,{...h,triggerRef:p,children:e.jsx("div",{style:{padding:"8px 12px"},children:"Popover content"})})]})},args:{isOpen:!0},parameters:{docs:{story:{inline:!1,height:"200px"},source:{language:"jsx",code:`
const triggerRef = useRef(null);

<Button ref={triggerRef}>Trigger</Button>
<Popover triggerRef={triggerRef} isOpen={isOpen} onOpenChange={setIsOpen}>
  <div style={{ padding: "8px 12px" }}>Popover content</div>
</Popover>
        `}}}},Ce=["Default","Standalone"];var s,a,m;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: args => {
    return <MenuTrigger>
        <Button>Press Me</Button>
        <Popover {...args}>
          <Menu>
            <Item>Item 1</Item>
            <Item>Item 2</Item>
            <Item>Item 3</Item>
          </Menu>
        </Popover>
      </MenuTrigger>;
  },
  args: {}
}`,...(m=(a=t.parameters)==null?void 0:a.docs)==null?void 0:m.source}}};var g,l,d,c,u;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: function StandalonePopover(args) {
    const triggerRef = useRef<HTMLButtonElement>(null);
    return <>
        <Button ref={triggerRef}>Trigger</Button>
        <Popover {...args} triggerRef={triggerRef}>
          <div style={{
          padding: "8px 12px"
        }}>Popover content</div>
        </Popover>
      </>;
  },
  args: {
    isOpen: true
  },
  parameters: {
    docs: {
      // An open popover is modal (it locks scrolling), so keep it in an iframe.
      story: {
        inline: false,
        height: "200px"
      },
      source: {
        language: "jsx",
        code: \`
const triggerRef = useRef(null);

<Button ref={triggerRef}>Trigger</Button>
<Popover triggerRef={triggerRef} isOpen={isOpen} onOpenChange={setIsOpen}>
  <div style={{ padding: "8px 12px" }}>Popover content</div>
</Popover>
        \`
      }
    }
  }
}`,...(d=(l=r.parameters)==null?void 0:l.docs)==null?void 0:d.source},description:{story:"Without a trigger wrapper, pass a `triggerRef` to position the popover and\ncontrol it with `isOpen` / `onOpenChange`.",...(u=(c=r.parameters)==null?void 0:c.docs)==null?void 0:u.description}}};export{t as Default,r as Standalone,Ce as __namedExportsOrder,ke as default};
