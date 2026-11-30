import{j as e,r as v}from"./iframe-DgEIgRJL.js";import{i as x}from"./helpers-DY66x9ht.js";import{M as P}from"./MenuTrigger-BRgQBVlX.js";import{I as o}from"./Collection-XTs81Cnz.js";import{P as n}from"./Popover.component-iilTS05v.js";import{B as f}from"./Button.component-DamaHZlo.js";import{M as R}from"./Menu.component-UuTU30hr.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./useMenuTrigger-B0LfUIZ0.js";import"./useObjectRef-Cymapdz8.js";import"./SSRProvider-DD5VVKJU.js";import"./useFocusable-BuTTYO6D.js";import"./useSelectableItem-71VwbIvQ.js";import"./usePress-BwDkhkxs.js";import"./useEvent-BJNsTYCQ.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-BwKq_1OF.js";import"./context-EXcZGYq1.js";import"./useDescription-V1Qi_xcy.js";import"./useLocalizedStringFormatter-CCvumRy5.js";import"./useOverlayTrigger-DL1U9Mvh.js";import"./useCloseOnScroll-OyitY4D-.js";import"./PressResponder-ByAJyko8.js";import"./Provider-CM1m_3Po.js";import"./Popover.context-DYXUkVpA.js";import"./index-B3MjBKOG.js";import"./context-2J632TEA.js";import"./useFocusWithin-DIW6wNL4.js";import"./getScrollParent-BL0kfGii.js";import"./useOverlayTriggerState-BYC_zjod.js";import"./useLabels-DIVqcXgp.js";import"./VisuallyHidden-CO8s4oM6.js";import"./useOverlayPosition-CnQHBlyc.js";import"./ProgressCircle.component-CTdLpa3O.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLabel-C-7vBHBj.js";import"./useNumberFormatter-DZILMUMk.js";import"./NumberFormatter-DNR9MAW-.js";import"./useRenderProps-iztx6gid.js";import"./index-Biy0CUoC.js";import"./colors-PU9nFmCW.js";import"./useForwardedRef-DGEZx_LS.js";import"./BaseButton-yrWz_9zZ.js";import"./mixins-DwVyx3XF.js";import"./useFocusRing-BGbkkkuE.js";import"./useButton-DJxzHwCK.js";import"./useLink-B-5lFmx0.js";import"./Loading.context-CtSbd-3c.js";import"./SpinnerLoader.component-dTSh5ciI.js";import"./Loader.component-B99t_0s7.js";import"./Flex.component-DnI0BI93.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-CInm2FMM.js";import"./Spinner.component-BrFlUGtV.js";import"./displayName-CEXLPPBu.js";import"./useSelectableList-WoQ4il3X.js";import"./DOMLayoutDelegate-D4fxJCyC.js";import"./useCollator-LNMnIoWq.js";import"./getItemCount-BH_bRvhb.js";import"./useHover-741yKCJZ.js";import"./useCollectionRenderer-DcwtReUH.js";import"./Divider.component-DEF4f3yT.js";const ke={title:"Overlays/Popover",component:n,parameters:{layout:"centered"},argTypes:{offset:{control:"number",description:"The distance in pixels between the popover and the target element.",table:{defaultValue:{summary:"8"}}},variant:{control:"select",options:["listbox","menu","datepicker"]},isOpen:{control:"boolean",description:"Whether the popover is open or not. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself (see the Standalone story)."},defaultOpen:{control:"boolean",description:"Whether the popover is open by default. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself.",table:{defaultValue:{summary:"false"}}},placement:{...x.placement,table:{defaultValue:{summary:'"bottom"'}}}}},t={render:i=>e.jsxs(P,{children:[e.jsx(f,{children:"Press Me"}),e.jsx(n,{...i,children:e.jsxs(R,{children:[e.jsx(o,{children:"Item 1"}),e.jsx(o,{children:"Item 2"}),e.jsx(o,{children:"Item 3"})]})})]}),args:{}},r={render:function(h){const p=v.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(f,{ref:p,children:"Trigger"}),e.jsx(n,{...h,triggerRef:p,children:e.jsx("div",{style:{padding:"8px 12px"},children:"Popover content"})})]})},args:{isOpen:!0},parameters:{docs:{story:{inline:!1,height:"200px"},source:{language:"jsx",code:`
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
