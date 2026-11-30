import{j as e,r as v}from"./iframe-Bo9xiwL-.js";import{i as x}from"./helpers-C4kCQ-u3.js";import{M as P}from"./MenuTrigger-A5N0GaD5.js";import{I as o}from"./Collection-C9Ob6ciQ.js";import{P as n}from"./Popover.component-dBYd8C5c.js";import{B as f}from"./Button.component-C7v56exC.js";import{M as R}from"./Menu.component-_6JcQd3e.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./useMenuTrigger-aA8VnVTJ.js";import"./useObjectRef-DiUC--kx.js";import"./SSRProvider-eu_FXDRm.js";import"./useFocusable-DgXTnOD6.js";import"./useSelectableItem-Dxy0auvR.js";import"./usePress-DRtqilon.js";import"./useEvent-ClQgNHFx.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-BFQV0GLS.js";import"./context-Bv5OJANc.js";import"./useDescription-F5Y6Znk6.js";import"./useLocalizedStringFormatter-BjNPL43o.js";import"./useOverlayTrigger-B4sB3__D.js";import"./useCloseOnScroll-D0zHaDUS.js";import"./PressResponder-CnPginHh.js";import"./Provider-CbXv9H5K.js";import"./Popover.context-C_Df6n0d.js";import"./index-CqrU4GCL.js";import"./context-BzKcE3kN.js";import"./useFocusWithin-CjccIMhh.js";import"./getScrollParent-BL0kfGii.js";import"./useOverlayTriggerState-DbLpP5Tx.js";import"./useLabels-UgNW6Qir.js";import"./VisuallyHidden-BPl4VZ5O.js";import"./useOverlayPosition-IPm7wP3i.js";import"./ProgressCircle.component-iLrzvzYu.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLabel-CFEzDy-f.js";import"./useNumberFormatter-Bv5cI3Hx.js";import"./NumberFormatter-DNR9MAW-.js";import"./useRenderProps-BnlTWYGw.js";import"./index-B_9Z6Wt9.js";import"./colors-PU9nFmCW.js";import"./useForwardedRef-guisFsbe.js";import"./BaseButton-DMq3r57k.js";import"./mixins-CHsKzAQl.js";import"./useFocusRing-aqU-DO8j.js";import"./useButton-DXLq_q2O.js";import"./useLink-B405196K.js";import"./Loading.context-9rk1PD52.js";import"./SpinnerLoader.component-DMevpmd9.js";import"./Spinner.component-Cz9Dkhn1.js";import"./Loader.component-CZAx7Zis.js";import"./Flex.component-B_mOAHkw.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C4JLrpVy.js";import"./displayName-CEXLPPBu.js";import"./useSelectableList-BK8NjNZs.js";import"./DOMLayoutDelegate-DtoFeR18.js";import"./useCollator-60cur19X.js";import"./getItemCount-D6AQsImg.js";import"./useHover-Fbg3b8CC.js";import"./useCollectionRenderer-DB529uqn.js";import"./Divider.component-BD9GLj0c.js";const ke={title:"Overlays/Popover",component:n,parameters:{layout:"centered"},argTypes:{offset:{control:"number",description:"The distance in pixels between the popover and the target element.",table:{defaultValue:{summary:"8"}}},variant:{control:"select",options:["listbox","menu","datepicker"]},isOpen:{control:"boolean",description:"Whether the popover is open or not. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself (see the Standalone story)."},defaultOpen:{control:"boolean",description:"Whether the popover is open by default. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself.",table:{defaultValue:{summary:"false"}}},placement:{...x.placement,table:{defaultValue:{summary:'"bottom"'}}}}},t={render:i=>e.jsxs(P,{children:[e.jsx(f,{children:"Press Me"}),e.jsx(n,{...i,children:e.jsxs(R,{children:[e.jsx(o,{children:"Item 1"}),e.jsx(o,{children:"Item 2"}),e.jsx(o,{children:"Item 3"})]})})]}),args:{}},r={render:function(h){const p=v.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(f,{ref:p,children:"Trigger"}),e.jsx(n,{...h,triggerRef:p,children:e.jsx("div",{style:{padding:"8px 12px"},children:"Popover content"})})]})},args:{isOpen:!0},parameters:{docs:{story:{inline:!1,height:"200px"},source:{language:"jsx",code:`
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
