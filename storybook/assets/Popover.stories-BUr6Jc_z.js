import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as t,T as n,dt as r,n as i,r as a,v as o}from"./iframe-C6lAKzM7.js";import{n as s,t as c}from"./Flex.component-CD1qE-wt.js";import{n as l,t as u}from"./Button.component-BGBG2Jmo.js";import{n as d,t as f}from"./Popover.component-DqxPjkd5.js";import{a as p,t as m}from"./Collection-DfiICo38.js";import{n as h,t as g}from"./MenuTrigger-CaELweXE.js";import{n as _,t as v}from"./Menu.component-BddzXAxa.js";import{n as y,t as b}from"./OverlayTrigger.component-DH4r4D_T.js";import{n as x,t as S}from"./Text.component-BH66g-zf.js";import{n as C,t as w}from"./ToggleSwitch.component-35J9YZjo.js";import{C as T,h as E}from"./helpers-CFTmSY9M.js";var D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{i(),D=t(),T(),o(),h(),d(),y(),_(),l(),p(),s(),x(),C(),O=r(),k=a.meta({title:`Overlays/Popover`,component:f,parameters:{layout:`centered`,cssprops:{popover:n}},argTypes:{offset:{control:`number`,description:`The distance in pixels between the popover and the target element.`,table:{defaultValue:{summary:`8`}}},variant:{control:`select`,options:[`popup`,`listbox`,`menu`,`datepicker`]},isOpen:{control:`boolean`,description:`Whether the popover is open or not. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself (see the Standalone story).`},defaultOpen:{control:`boolean`,description:`Whether the popover is open by default. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself.`,table:{defaultValue:{summary:`false`}}},placement:{...E.placement,table:{defaultValue:{summary:`"bottom"`}}}}}),A=k.story({render:e=>(0,O.jsxs)(b,{children:[(0,O.jsx)(u,{variant:`secondary`,children:`Notifications`}),(0,O.jsx)(f,{variant:`popup`,...e,style:{width:`280px`},children:(0,O.jsxs)(c,{$direction:`column`,$gap:`3`,children:[(0,O.jsx)(S,{$size:`4`,$weight:`bold`,children:`Notifications`}),(0,O.jsx)(w,{defaultSelected:!0,children:`Email me about comments`}),(0,O.jsx)(w,{children:`Email me weekly summaries`})]})})]})}),j=k.story({render:e=>(0,O.jsxs)(c,{$gap:`2`,children:[(0,O.jsxs)(b,{children:[(0,O.jsx)(u,{variant:`secondary`,children:`top`}),(0,O.jsx)(f,{variant:`popup`,...e,placement:`top`,children:(0,O.jsx)(S,{$size:`3`,children:`Placed top`})})]}),(0,O.jsxs)(b,{children:[(0,O.jsx)(u,{variant:`secondary`,children:`bottom`}),(0,O.jsx)(f,{variant:`popup`,...e,placement:`bottom`,children:(0,O.jsx)(S,{$size:`3`,children:`Placed bottom`})})]}),(0,O.jsxs)(b,{children:[(0,O.jsx)(u,{variant:`secondary`,children:`left`}),(0,O.jsx)(f,{variant:`popup`,...e,placement:`left`,children:(0,O.jsx)(S,{$size:`3`,children:`Placed left`})})]}),(0,O.jsxs)(b,{children:[(0,O.jsx)(u,{variant:`secondary`,children:`right`}),(0,O.jsx)(f,{variant:`popup`,...e,placement:`right`,children:(0,O.jsx)(S,{$size:`3`,children:`Placed right`})})]})]})}),M=k.story({render:e=>(0,O.jsxs)(b,{children:[(0,O.jsx)(u,{variant:`secondary`,style:{width:`320px`},children:`Choose a workspace`}),(0,O.jsx)(f,{variant:`popup`,...e,style:{width:`var(--trigger-width)`},children:(0,O.jsx)(S,{$size:`3`,children:`This popover is exactly as wide as the button that opened it.`})})]})}),N=k.story({render:e=>(0,O.jsxs)(g,{children:[(0,O.jsx)(u,{children:`Actions`}),(0,O.jsx)(f,{...e,children:(0,O.jsxs)(v,{children:[(0,O.jsx)(m,{children:`Edit`}),(0,O.jsx)(m,{children:`Duplicate`}),(0,O.jsx)(m,{children:`Delete`})]})})]})}),P=k.story({render:function(e){let t=(0,D.useRef)(null),[n,r]=(0,D.useState)(!0);return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(u,{ref:t,variant:`secondary`,onPress:()=>r(!n),children:`Trigger`}),(0,O.jsx)(f,{variant:`popup`,...e,triggerRef:t,isOpen:n,onOpenChange:r,children:(0,O.jsx)(S,{$size:`3`,children:`Positioned next to the trigger.`})})]})},args:{isOpen:!0},parameters:{docs:{story:{inline:!1,height:`200px`},source:{language:`jsx`,code:`
const triggerRef = useRef(null);
const [isOpen, setIsOpen] = useState(true);

<Button ref={triggerRef} onPress={() => setIsOpen(!isOpen)}>Trigger</Button>
<Popover variant="popup" triggerRef={triggerRef} isOpen={isOpen} onOpenChange={setIsOpen}>
  <Text $size="3">Positioned next to the trigger.</Text>
</Popover>
        `}}}}),F=[`Default`,`Placement`,`MatchTriggerWidth`,`WithMenu`,`Standalone`],A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <OverlayTrigger>
      <Button variant="secondary">Notifications</Button>
      <Popover variant="popup" {...args} style={{ width: "280px" }}>
        <Flex $direction="column" $gap="3">
          <Text $size="4" $weight="bold">
            Notifications
          </Text>
          <ToggleSwitch defaultSelected>Email me about comments</ToggleSwitch>
          <ToggleSwitch>Email me weekly summaries</ToggleSwitch>
        </Flex>
      </Popover>
    </OverlayTrigger>
  ),
})`,...A.input.parameters?.docs?.source},description:{story:'Press the button. Inside an `OverlayTrigger`, the trigger opens the\npopover, and clicking outside it or pressing Escape closes it.\n\n`variant="popup"` gives it a padded surface with a border and shadow, for\ncontent of your own. Restyle it with the `popup-*` theme tokens. Without a\nvariant, a `Popover` has no visual style: it only positions its content.',...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Flex $gap="2">
      <OverlayTrigger>
        <Button variant="secondary">top</Button>
        <Popover variant="popup" {...args} placement="top">
          <Text $size="3">Placed top</Text>
        </Popover>
      </OverlayTrigger>
      <OverlayTrigger>
        <Button variant="secondary">bottom</Button>
        <Popover variant="popup" {...args} placement="bottom">
          <Text $size="3">Placed bottom</Text>
        </Popover>
      </OverlayTrigger>
      <OverlayTrigger>
        <Button variant="secondary">left</Button>
        <Popover variant="popup" {...args} placement="left">
          <Text $size="3">Placed left</Text>
        </Popover>
      </OverlayTrigger>
      <OverlayTrigger>
        <Button variant="secondary">right</Button>
        <Popover variant="popup" {...args} placement="right">
          <Text $size="3">Placed right</Text>
        </Popover>
      </OverlayTrigger>
    </Flex>
  ),
})`,...j.input.parameters?.docs?.source},description:{story:"`placement` sets the side the popover prefers. If there isn't room there,\nit flips to the other side. `offset` sets the gap between the popover and\nits trigger.",...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <OverlayTrigger>
      <Button variant="secondary" style={{ width: "320px" }}>
        Choose a workspace
      </Button>
      <Popover
        variant="popup"
        {...args}
        style={{ width: "var(--trigger-width)" }}
      >
        <Text $size="3">
          This popover is exactly as wide as the button that opened it.
        </Text>
      </Popover>
    </OverlayTrigger>
  ),
})`,...M.input.parameters?.docs?.source},description:{story:"The popover sets `--trigger-width` to the trigger's width, so it can match\nit, as here. A function child receives the same value as `triggerWidth`.",...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <MenuTrigger>
      <Button>Actions</Button>
      <Popover {...args}>
        <Menu>
          <Item>Edit</Item>
          <Item>Duplicate</Item>
          <Item>Delete</Item>
        </Menu>
      </Popover>
    </MenuTrigger>
  ),
})`,...N.input.parameters?.docs?.source},description:{story:'Menus, selects and date pickers open in a `Popover` too. Their trigger\ncomponents set its `variant` (`"menu"`, `"listbox"`, `"datepicker"`), which\nstyles it to match.',...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function StandalonePopover(args) {
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [isOpen, setIsOpen] = useState(true);
    return (
      <>
        <Button
          ref={triggerRef}
          variant="secondary"
          onPress={() => setIsOpen(!isOpen)}
        >
          Trigger
        </Button>
        <Popover
          variant="popup"
          {...args}
          triggerRef={triggerRef}
          isOpen={isOpen}
          onOpenChange={setIsOpen}
        >
          <Text $size="3">Positioned next to the trigger.</Text>
        </Popover>
      </>
    );
  },
  args: {
    isOpen: true,
  },
  parameters: {
    docs: {
      // An open popover is modal (it locks scrolling), so keep it in an iframe.
      story: { inline: false, height: "200px" },
      source: {
        language: "jsx",
        code: \`
const triggerRef = useRef(null);
const [isOpen, setIsOpen] = useState(true);

<Button ref={triggerRef} onPress={() => setIsOpen(!isOpen)}>Trigger</Button>
<Popover variant="popup" triggerRef={triggerRef} isOpen={isOpen} onOpenChange={setIsOpen}>
  <Text $size="3">Positioned next to the trigger.</Text>
</Popover>
        \`,
      },
    },
  },
})`,...P.input.parameters?.docs?.source},description:{story:"Without a trigger wrapper, pass a `triggerRef` to position the popover and\ncontrol it with `isOpen` / `onOpenChange`.",...P.input.parameters?.docs?.description}}}})))()}I();export{A as Default,M as MatchTriggerWidth,j as Placement,P as Standalone,N as WithMenu,F as __namedExportsOrder};