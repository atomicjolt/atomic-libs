import{j as e,r as v}from"./iframe-BmxXzLjA.js";import{i as x}from"./helpers-bINrIqMt.js";import{M as P}from"./MenuTrigger-CZH37YH7.js";import{I as o}from"./Collection-CtVnpjB8.js";import{P as n}from"./Popover.component-B5Bw7PTe.js";import{B as f}from"./Button.component-DqWvRjgw.js";import{M as R}from"./Menu.component-8j42gNxp.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./useMenuTrigger-Cm-bd5ou.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./useFocusable-Dk29lQ-w.js";import"./useSelectableItem-y_q_jzwQ.js";import"./usePress-C4OWLSpL.js";import"./useEvent-B5l1rQIz.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-DUK3F2RS.js";import"./context-BYfezJFk.js";import"./useDescription-BJ1LTGd3.js";import"./useLocalizedStringFormatter-BVVXrs4I.js";import"./useOverlayTrigger-MQue0t9a.js";import"./useCloseOnScroll-D_oXMDZN.js";import"./PressResponder-B7w_jvDO.js";import"./Provider-Uyn0DCoq.js";import"./Popover.context-C5uhvOyP.js";import"./index-DdSpldO2.js";import"./context-CDG99Dwb.js";import"./useFocusWithin-RYnZiRt7.js";import"./getScrollParent-BL0kfGii.js";import"./useOverlayTriggerState-BYzGsRIK.js";import"./useLabels-DHXi0b3v.js";import"./VisuallyHidden-D2XIvKrz.js";import"./useOverlayPosition-w3L3e9gK.js";import"./ProgressCircle.component-BkgeZs3a.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLabel-BmyKd_4x.js";import"./useNumberFormatter-C9pk7dwF.js";import"./NumberFormatter-DNR9MAW-.js";import"./useRenderProps-DfXVZoG_.js";import"./index-SUrrfnhQ.js";import"./colors-PU9nFmCW.js";import"./useForwardedRef-OO917c1V.js";import"./BaseButton-c5DGRfG4.js";import"./mixins-Barr6aQo.js";import"./useFocusRing-Dxz801rF.js";import"./useButton-B9gm0zNa.js";import"./useLink-hfX5F6AU.js";import"./Loading.context-XOQ_jTL5.js";import"./SpinnerLoader.component-C3q-Ypbk.js";import"./Loader.component-CCwa-TX9.js";import"./Flex.component-BNRMpBVI.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BD7JNrhN.js";import"./Spinner.component-D91oQfaZ.js";import"./displayName-CEXLPPBu.js";import"./useSelectableList-DT03cQPs.js";import"./DOMLayoutDelegate-CDl6t064.js";import"./useCollator-DgK3aUb6.js";import"./getItemCount-BUwkC-YS.js";import"./useHover-CGcr3uBQ.js";import"./useCollectionRenderer-DdfzzFCy.js";import"./Divider.component-B-J__3CX.js";const ke={title:"Overlays/Popover",component:n,parameters:{layout:"centered"},argTypes:{offset:{control:"number",description:"The distance in pixels between the popover and the target element.",table:{defaultValue:{summary:"8"}}},variant:{control:"select",options:["listbox","menu","datepicker"]},isOpen:{control:"boolean",description:"Whether the popover is open or not. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself (see the Standalone story)."},defaultOpen:{control:"boolean",description:"Whether the popover is open by default. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself.",table:{defaultValue:{summary:"false"}}},placement:{...x.placement,table:{defaultValue:{summary:'"bottom"'}}}}},t={render:i=>e.jsxs(P,{children:[e.jsx(f,{children:"Press Me"}),e.jsx(n,{...i,children:e.jsxs(R,{children:[e.jsx(o,{children:"Item 1"}),e.jsx(o,{children:"Item 2"}),e.jsx(o,{children:"Item 3"})]})})]}),args:{}},r={render:function(h){const p=v.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(f,{ref:p,children:"Trigger"}),e.jsx(n,{...h,triggerRef:p,children:e.jsx("div",{style:{padding:"8px 12px"},children:"Popover content"})})]})},args:{isOpen:!0},parameters:{docs:{story:{inline:!1,height:"200px"},source:{language:"jsx",code:`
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
