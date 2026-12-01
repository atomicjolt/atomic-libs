import{j as e,r as v}from"./iframe-D0sFwd4Q.js";import{i as x}from"./helpers-DzPrqJf5.js";import{M as P}from"./MenuTrigger-DzDK35nr.js";import{I as o}from"./Collection-D5sVd7gR.js";import{P as n}from"./Popover.component-Ds6x30Rc.js";import{B as f}from"./Button.component-BvKgRIaP.js";import{M as R}from"./Menu.component-AdVoimmo.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./useMenuTrigger-CLBSlXYS.js";import"./useObjectRef-B8wPKGbw.js";import"./SSRProvider-BapxASXZ.js";import"./useFocusable-ACmZm6Qh.js";import"./useSelectableItem-DjI2ipQ9.js";import"./usePress-B1nXpcjU.js";import"./useEvent-DAt_CJk_.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-BkLRj1jk.js";import"./context-AWuOsNBq.js";import"./useDescription-BxL-7RTX.js";import"./useLocalizedStringFormatter-DZIVTt4G.js";import"./useOverlayTrigger-BEtLQ8IF.js";import"./useCloseOnScroll-CCnS1fVv.js";import"./PressResponder-BgVnFaf2.js";import"./Provider-PDbhjlwx.js";import"./Popover.context-1YGycHug.js";import"./index-CVbAdm-P.js";import"./context-Eg2YFNcm.js";import"./useFocusWithin-bE1tGCOZ.js";import"./getScrollParent-BL0kfGii.js";import"./useOverlayTriggerState-DjP4YNdJ.js";import"./useLabels-DkTDneLt.js";import"./VisuallyHidden-BwnkY_fr.js";import"./useOverlayPosition-8rgHbqKK.js";import"./ProgressCircle.component-Cegrz8g-.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLabel-BP6BYAUm.js";import"./useNumberFormatter-DNDP1Tds.js";import"./NumberFormatter-DNR9MAW-.js";import"./useRenderProps-BpXcgCx_.js";import"./index-DbsiEl6S.js";import"./colors-PU9nFmCW.js";import"./useForwardedRef-mPlgc-ts.js";import"./BaseButton--MaDCgqN.js";import"./mixins-DOXUOub5.js";import"./useFocusRing-D4iHP4dN.js";import"./useButton-DAo7xOF7.js";import"./useLink-DAmEzTMr.js";import"./Loading.context-CB0ZnGBr.js";import"./SpinnerLoader.component-CO_9HbZN.js";import"./Loader.component-BgWK-fUp.js";import"./Flex.component-qkjff6QG.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C6ui6b9c.js";import"./Spinner.component-DNru7fmM.js";import"./displayName-CEXLPPBu.js";import"./useSelectableList-C7ZagkR7.js";import"./DOMLayoutDelegate-DQo0JKcJ.js";import"./useCollator-KTSnThex.js";import"./getItemCount-fqkT1HnW.js";import"./useHover-B101mUsK.js";import"./useCollectionRenderer-D5hPPVMj.js";import"./Divider.component-B3y_g1HI.js";const ke={title:"Overlays/Popover",component:n,parameters:{layout:"centered"},argTypes:{offset:{control:"number",description:"The distance in pixels between the popover and the target element.",table:{defaultValue:{summary:"8"}}},variant:{control:"select",options:["listbox","menu","datepicker"]},isOpen:{control:"boolean",description:"Whether the popover is open or not. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself (see the Standalone story)."},defaultOpen:{control:"boolean",description:"Whether the popover is open by default. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself.",table:{defaultValue:{summary:"false"}}},placement:{...x.placement,table:{defaultValue:{summary:'"bottom"'}}}}},t={render:i=>e.jsxs(P,{children:[e.jsx(f,{children:"Press Me"}),e.jsx(n,{...i,children:e.jsxs(R,{children:[e.jsx(o,{children:"Item 1"}),e.jsx(o,{children:"Item 2"}),e.jsx(o,{children:"Item 3"})]})})]}),args:{}},r={render:function(h){const p=v.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(f,{ref:p,children:"Trigger"}),e.jsx(n,{...h,triggerRef:p,children:e.jsx("div",{style:{padding:"8px 12px"},children:"Popover content"})})]})},args:{isOpen:!0},parameters:{docs:{story:{inline:!1,height:"200px"},source:{language:"jsx",code:`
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
