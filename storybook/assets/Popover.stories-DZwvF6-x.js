import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{f as t,kt as n,lt as r,y as i}from"./iframe-CiBAhhf8.js";import{n as a,t as o}from"./Flex.component-BBOOpAfq.js";import{n as s,t as c}from"./Button.component-CGXtizLT.js";import{n as l,t as u}from"./Popover.component-BCwVv1h3.js";import{a as d,t as f}from"./Collection-lcynHRzc.js";import{n as p,t as m}from"./MenuTrigger-I7X1xWr7.js";import{n as h,t as g}from"./Menu.component-04UPi8HQ.js";import{n as _,t as v}from"./OverlayTrigger.component-BO7zuux2.js";import{n as y,t as b}from"./Text.component-CFnBO0vo.js";import{n as x,t as S}from"./ToggleSwitch.component-BPoo3YnI.js";import{g as C,w}from"./helpers-D6SWD13x.js";var T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{T=n(),w(),t(),p(),l(),_(),h(),s(),d(),a(),y(),x(),E=r(),D={title:`Overlays/Popover`,component:u,parameters:{layout:`centered`,cssprops:{popover:i}},argTypes:{offset:{control:`number`,description:`The distance in pixels between the popover and the target element.`,table:{defaultValue:{summary:`8`}}},variant:{control:`select`,options:[`popup`,`listbox`,`menu`,`datepicker`]},isOpen:{control:`boolean`,description:`Whether the popover is open or not. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself (see the Standalone story).`},defaultOpen:{control:`boolean`,description:`Whether the popover is open by default. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself.`,table:{defaultValue:{summary:`false`}}},placement:{...C.placement,table:{defaultValue:{summary:`"bottom"`}}}}},O={render:e=>(0,E.jsxs)(v,{children:[(0,E.jsx)(c,{variant:`secondary`,children:`Notifications`}),(0,E.jsx)(u,{variant:`popup`,...e,style:{width:`280px`},children:(0,E.jsxs)(o,{$direction:`column`,$gap:`3`,children:[(0,E.jsx)(b,{$size:`4`,$weight:`bold`,children:`Notifications`}),(0,E.jsx)(S,{defaultSelected:!0,children:`Email me about comments`}),(0,E.jsx)(S,{children:`Email me weekly summaries`})]})})]})},k={render:e=>(0,E.jsx)(o,{$gap:`2`,children:[`top`,`bottom`,`left`,`right`].map(t=>(0,E.jsxs)(v,{children:[(0,E.jsx)(c,{variant:`secondary`,children:t}),(0,E.jsx)(u,{variant:`popup`,...e,placement:t,children:(0,E.jsxs)(b,{$size:`3`,children:[`Placed `,t]})})]},t))})},A={render:e=>(0,E.jsxs)(v,{children:[(0,E.jsx)(c,{variant:`secondary`,style:{width:`320px`},children:`Choose a workspace`}),(0,E.jsx)(u,{variant:`popup`,...e,style:{width:`var(--trigger-width)`},children:(0,E.jsx)(b,{$size:`3`,children:`This popover is exactly as wide as the button that opened it.`})})]})},j={render:e=>(0,E.jsxs)(m,{children:[(0,E.jsx)(c,{children:`Actions`}),(0,E.jsx)(u,{...e,children:(0,E.jsxs)(g,{children:[(0,E.jsx)(f,{children:`Edit`}),(0,E.jsx)(f,{children:`Duplicate`}),(0,E.jsx)(f,{children:`Delete`})]})})]})},M={render:function(e){let t=(0,T.useRef)(null),[n,r]=(0,T.useState)(e.isOpen??!1);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(c,{ref:t,variant:`secondary`,onPress:()=>r(!n),children:`Trigger`}),(0,E.jsx)(u,{variant:`popup`,...e,triggerRef:t,isOpen:n,onOpenChange:r,children:(0,E.jsx)(b,{$size:`3`,children:`Positioned next to the trigger.`})})]})},args:{isOpen:!0},parameters:{docs:{story:{inline:!1,height:`200px`},source:{language:`jsx`,code:`
const triggerRef = useRef(null);
const [isOpen, setIsOpen] = useState(true);

<Button ref={triggerRef} onPress={() => setIsOpen(!isOpen)}>Trigger</Button>
<Popover variant="popup" triggerRef={triggerRef} isOpen={isOpen} onOpenChange={setIsOpen}>
  <Text $size="3">Positioned next to the trigger.</Text>
</Popover>
        `}}}},N=[`Default`,`Placement`,`MatchTriggerWidth`,`WithMenu`,`Standalone`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => <OverlayTrigger>
      <Button variant="secondary">Notifications</Button>
      <Popover variant="popup" {...args} style={{
      width: "280px"
    }}>
        <Flex $direction="column" $gap="3">
          <Text $size="4" $weight="bold">
            Notifications
          </Text>
          <ToggleSwitch defaultSelected>Email me about comments</ToggleSwitch>
          <ToggleSwitch>Email me weekly summaries</ToggleSwitch>
        </Flex>
      </Popover>
    </OverlayTrigger>
}`,...O.parameters?.docs?.source},description:{story:'Press the button. Inside an `OverlayTrigger`, the trigger opens the\npopover, and clicking outside it or pressing Escape closes it.\n\n`variant="popup"` gives it a padded surface with a border and shadow, for\ncontent of your own. Restyle it with the `popup-*` theme tokens. Without a\nvariant, a `Popover` has no visual style: it only positions its content.',...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => <Flex $gap="2">
      {(["top", "bottom", "left", "right"] as const).map(placement => <OverlayTrigger key={placement}>
          <Button variant="secondary">{placement}</Button>
          <Popover variant="popup" {...args} placement={placement}>
            <Text $size="3">Placed {placement}</Text>
          </Popover>
        </OverlayTrigger>)}
    </Flex>
}`,...k.parameters?.docs?.source},description:{story:"`placement` sets the side the popover prefers. If there isn't room there,\nit flips to the other side. `offset` sets the gap between the popover and\nits trigger.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => <OverlayTrigger>
      <Button variant="secondary" style={{
      width: "320px"
    }}>
        Choose a workspace
      </Button>
      <Popover variant="popup" {...args} style={{
      width: "var(--trigger-width)"
    }}>
        <Text $size="3">
          This popover is exactly as wide as the button that opened it.
        </Text>
      </Popover>
    </OverlayTrigger>
}`,...A.parameters?.docs?.source},description:{story:"The popover sets `--trigger-width` to the trigger's width, so it can match\nit, as here. A function child receives the same value as `triggerWidth`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: args => <MenuTrigger>
      <Button>Actions</Button>
      <Popover {...args}>
        <Menu>
          <Item>Edit</Item>
          <Item>Duplicate</Item>
          <Item>Delete</Item>
        </Menu>
      </Popover>
    </MenuTrigger>
}`,...j.parameters?.docs?.source},description:{story:'Menus, selects and date pickers open in a `Popover` too. Their trigger\ncomponents set its `variant` (`"menu"`, `"listbox"`, `"datepicker"`), which\nstyles it to match.',...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: function StandalonePopover(args) {
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [isOpen, setIsOpen] = useState(args.isOpen ?? false);
    return <>
        <Button ref={triggerRef} variant="secondary" onPress={() => setIsOpen(!isOpen)}>
          Trigger
        </Button>
        <Popover variant="popup" {...args} triggerRef={triggerRef} isOpen={isOpen} onOpenChange={setIsOpen}>
          <Text $size="3">Positioned next to the trigger.</Text>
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
const [isOpen, setIsOpen] = useState(true);

<Button ref={triggerRef} onPress={() => setIsOpen(!isOpen)}>Trigger</Button>
<Popover variant="popup" triggerRef={triggerRef} isOpen={isOpen} onOpenChange={setIsOpen}>
  <Text $size="3">Positioned next to the trigger.</Text>
</Popover>
        \`
      }
    }
  }
}`,...M.parameters?.docs?.source},description:{story:"Without a trigger wrapper, pass a `triggerRef` to position the popover and\ncontrol it with `isOpen` / `onOpenChange`.",...M.parameters?.docs?.description}}}})))()}P();export{O as Default,A as MatchTriggerWidth,k as Placement,M as Standalone,j as WithMenu,N as __namedExportsOrder,D as default};