import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,Ct as n,S as r,Vt as i,k as a,n as o,r as s,zt as c}from"./iframe-FIEQ12dw.js";import{n as l,t as u}from"./Flex.component-DjRwL3vi.js";import{n as d,t as f}from"./Button.component-y9hDaYas.js";import{n as p,t as m}from"./Popover.component-CtghqIQe.js";import{a as h,t as g}from"./Collection-Bf_anjs9.js";import{n as _,t as v}from"./MenuTrigger-QvVBzVoH.js";import{n as y,t as b}from"./Menu.component-DzS-fHye.js";import{n as x,t as S}from"./OverlayTrigger.component-CP8y9FMv.js";import{n as C,t as w}from"./Text.component-BMqhL-SI.js";import{n as T,t as E}from"./ToggleSwitch.component-cLxXKtR0.js";import{n as D,t as O}from"./Card.component-ly8nyf7B.js";import{C as k,h as A}from"./helpers-B5OrYhd_.js";var j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{t(),o(),j=c(),k(),r(),_(),p(),x(),y(),d(),h(),D(),l(),C(),T(),M=n(),i(),{expect:N,screen:P}=__STORYBOOK_MODULE_TEST__,F=s.meta({title:`Overlays/Popover`,component:m,parameters:{layout:`centered`,cssprops:{popover:a}},argTypes:{offset:{control:`number`,description:`The distance in pixels between the popover and the target element.`,table:{defaultValue:{summary:`8`}}},variant:{control:`select`,options:[`popup`,`listbox`,`menu`,`datepicker`]},isOpen:{control:`boolean`,description:`Whether the popover is open or not. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself (see the Standalone story).`},defaultOpen:{control:`boolean`,description:`Whether the popover is open by default. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself.`,table:{defaultValue:{summary:`false`}}},placement:{...A.placement,table:{defaultValue:{summary:`"bottom"`}}}}}),I=F.story({render:e=>(0,M.jsxs)(S,{children:[(0,M.jsx)(f,{variant:`secondary`,children:`Notifications`}),(0,M.jsx)(m,{variant:`popup`,...e,style:{width:`280px`},children:(0,M.jsxs)(u,{$direction:`column`,$gap:`3`,children:[(0,M.jsx)(w,{$size:`4`,$weight:`bold`,children:`Notifications`}),(0,M.jsx)(E,{defaultSelected:!0,children:`Email me about comments`}),(0,M.jsx)(E,{children:`Email me weekly summaries`})]})})]})}),L=F.story({render:e=>(0,M.jsxs)(u,{$gap:`2`,children:[(0,M.jsxs)(S,{children:[(0,M.jsx)(f,{variant:`secondary`,children:`top`}),(0,M.jsx)(m,{variant:`popup`,...e,placement:`top`,children:(0,M.jsx)(w,{$size:`3`,children:`Placed top`})})]}),(0,M.jsxs)(S,{children:[(0,M.jsx)(f,{variant:`secondary`,children:`bottom`}),(0,M.jsx)(m,{variant:`popup`,...e,placement:`bottom`,children:(0,M.jsx)(w,{$size:`3`,children:`Placed bottom`})})]}),(0,M.jsxs)(S,{children:[(0,M.jsx)(f,{variant:`secondary`,children:`left`}),(0,M.jsx)(m,{variant:`popup`,...e,placement:`left`,children:(0,M.jsx)(w,{$size:`3`,children:`Placed left`})})]}),(0,M.jsxs)(S,{children:[(0,M.jsx)(f,{variant:`secondary`,children:`right`}),(0,M.jsx)(m,{variant:`popup`,...e,placement:`right`,children:(0,M.jsx)(w,{$size:`3`,children:`Placed right`})})]})]})}),R=F.story({render:e=>(0,M.jsxs)(S,{children:[(0,M.jsx)(f,{variant:`secondary`,style:{width:`320px`},children:`Choose a workspace`}),(0,M.jsx)(m,{variant:`popup`,...e,style:{width:`var(--trigger-width)`},children:(0,M.jsx)(w,{$size:`3`,children:`This popover is exactly as wide as the button that opened it.`})})]})}),z=F.story({render:function(e){let[t,n]=(0,j.useState)(!1);return(0,M.jsxs)(S,{isOpen:t,onOpenChange:n,children:[(0,M.jsx)(f,{variant:`secondary`,children:`Notification settings`}),(0,M.jsx)(m,{...e,style:{width:`320px`},children:(0,M.jsxs)(O,{variant:`raised`,children:[(0,M.jsx)(O.Header,{children:(0,M.jsx)(O.Title,{children:`Notifications`})}),(0,M.jsx)(O.Panel,{children:(0,M.jsxs)(u,{$direction:`column`,$gap:`3`,children:[(0,M.jsx)(E,{defaultSelected:!0,children:`Email me about comments`}),(0,M.jsx)(E,{children:`Email me weekly summaries`})]})}),(0,M.jsxs)(O.Footer,{children:[(0,M.jsx)(f,{variant:`secondary`,onPress:()=>n(!1),children:`Cancel`}),(0,M.jsx)(f,{onPress:()=>n(!1),children:`Save`})]})]})})]})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Notification settings`})),await N(await P.findByText(`Notifications`)).toBeVisible(),await t.click(P.getByRole(`button`,{name:`Save`})),await N(P.queryByText(`Notifications`)).not.toBeInTheDocument()}}),B=F.story({render:e=>(0,M.jsxs)(v,{children:[(0,M.jsx)(f,{children:`Actions`}),(0,M.jsx)(m,{...e,children:(0,M.jsxs)(b,{children:[(0,M.jsx)(g,{children:`Edit`}),(0,M.jsx)(g,{children:`Duplicate`}),(0,M.jsx)(g,{children:`Delete`})]})})]})}),V=F.story({render:function(e){let t=(0,j.useRef)(null),[n,r]=(0,j.useState)(!0);return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(f,{ref:t,variant:`secondary`,onPress:()=>r(!n),children:`Trigger`}),(0,M.jsx)(m,{variant:`popup`,...e,triggerRef:t,isOpen:n,onOpenChange:r,children:(0,M.jsx)(w,{$size:`3`,children:`Positioned next to the trigger.`})})]})},args:{isOpen:!0},parameters:{docs:{story:{inline:!1,height:`200px`},source:{language:`jsx`,code:`
const triggerRef = useRef(null);
const [isOpen, setIsOpen] = useState(true);

<Button ref={triggerRef} onPress={() => setIsOpen(!isOpen)}>Trigger</Button>
<Popover variant="popup" triggerRef={triggerRef} isOpen={isOpen} onOpenChange={setIsOpen}>
  <Text $size="3">Positioned next to the trigger.</Text>
</Popover>
        `}}}}),H=[`Default`,`Placement`,`MatchTriggerWidth`,`WithCard`,`WithMenu`,`Standalone`],I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...I.input.parameters?.docs?.source},description:{story:'Press the button. Inside an `OverlayTrigger`, the trigger opens the\npopover, and clicking outside it or pressing Escape closes it.\n\n`variant="popup"` gives it a padded surface with a border and shadow, for\ncontent of your own. Restyle it with the `popup-*` theme tokens. Without a\nvariant, a `Popover` has no visual style: it only positions its content.',...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...L.input.parameters?.docs?.source},description:{story:"`placement` sets the side the popover prefers. If there isn't room there,\nit flips to the other side. `offset` sets the gap between the popover and\nits trigger.",...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...R.input.parameters?.docs?.source},description:{story:"The popover sets `--trigger-width` to the trigger's width, so it can match\nit, as here. A function child receives the same value as `triggerWidth`.",...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function PopoverWithCard(args) {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <OverlayTrigger isOpen={isOpen} onOpenChange={setIsOpen}>
        <Button variant="secondary">Notification settings</Button>
        <Popover {...args} style={{ width: "320px" }}>
          <Card variant="raised">
            <Card.Header>
              <Card.Title>Notifications</Card.Title>
            </Card.Header>
            <Card.Panel>
              <Flex $direction="column" $gap="3">
                <ToggleSwitch defaultSelected>
                  Email me about comments
                </ToggleSwitch>
                <ToggleSwitch>Email me weekly summaries</ToggleSwitch>
              </Flex>
            </Card.Panel>
            <Card.Footer>
              <Button variant="secondary" onPress={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button onPress={() => setIsOpen(false)}>Save</Button>
            </Card.Footer>
          </Card>
        </Popover>
      </OverlayTrigger>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Notification settings" })
    );
    // The popover renders in a portal, outside the story's canvas.
    await expect(await screen.findByText("Notifications")).toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await expect(screen.queryByText("Notifications")).not.toBeInTheDocument();
  },
})`,...z.input.parameters?.docs?.source},description:{story:`For a structured surface, leave out the \`variant\` and make a
\`<Card variant="raised">\` the popover's child: the card draws the
background, border and shadow, and its header, panels and footer lay out
the content.`,...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...B.input.parameters?.docs?.source},description:{story:'Menus, selects and date pickers open in a `Popover` too. Their trigger\ncomponents set its `variant` (`"menu"`, `"listbox"`, `"datepicker"`), which\nstyles it to match.',...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...V.input.parameters?.docs?.source},description:{story:"Without a trigger wrapper, pass a `triggerRef` to position the popover and\ncontrol it with `isOpen` / `onOpenChange`.",...V.input.parameters?.docs?.description}}}})))()}U();export{I as Default,R as MatchTriggerWidth,L as Placement,V as Standalone,z as WithCard,B as WithMenu,H as __namedExportsOrder};