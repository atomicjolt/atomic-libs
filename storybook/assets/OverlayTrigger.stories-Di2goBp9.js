import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as n,n as r,r as i,zt as a}from"./iframe-FIEQ12dw.js";import{i as o,n as s,r as c,t as l}from"./useObjectRef-NYJCgzac.js";import{U as u,W as d,h as f,p}from"./focusSafely-BzEjwgA_.js";import{s as m}from"./utils-DxA2ILL7.js";import{n as h,t as g}from"./usePress-kWueqoJC.js";import{i as _,n as v}from"./useFocusable-DQPplhcO.js";import{n as y,t as b}from"./IconButton.component-An37XzfB.js";import{n as x,t as S}from"./Flex.component-DjRwL3vi.js";import{n as C,t as w}from"./Button.component-y9hDaYas.js";import{n as T,t as E}from"./Popover.component-CtghqIQe.js";import{n as D,t as O}from"./Modal.component-B_kWTlEX.js";import{n as k,t as A}from"./OverlayTrigger.component-CP8y9FMv.js";import{n as j,t as M}from"./Text.component-BMqhL-SI.js";import{C as N,m as P}from"./helpers-B5OrYhd_.js";var F,I;function L(){return(L=e((()=>{h(),_(),s(),d(),f(),o(),F=t(a(),1),I=F.forwardRef(({children:e,...t},n)=>{n=l(n);let{pressProps:r}=g({...t,ref:n}),{focusableProps:i}=v(t,n),a=F.Children.only(e);(0,F.useEffect)(()=>{let e=n.current;if(!e||!(e instanceof u(e).Element))console.error(`<Pressable> child must forward its ref to a DOM element.`);else if(!p(e))console.warn(`<Pressable> child must be focusable. Please ensure the tabIndex prop is passed through.`);else if(e.localName!==`button`&&e.localName!==`input`&&e.localName!==`select`&&e.localName!==`textarea`&&e.localName!==`a`&&e.localName!==`area`&&e.localName!==`summary`){let t=e.getAttribute(`role`);t?t!==`application`&&t!==`button`&&t!==`checkbox`&&t!==`combobox`&&t!==`gridcell`&&t!==`link`&&t!==`menuitem`&&t!==`menuitemcheckbox`&&t!==`menuitemradio`&&t!==`option`&&t!==`radio`&&t!==`searchbox`&&t!==`separator`&&t!==`slider`&&t!==`spinbutton`&&t!==`switch`&&t!==`tab`&&t!==`textbox`&&t!==`treeitem`&&console.warn(`<Pressable> child must have an interactive ARIA role. Got "${t}".`):console.warn(`<Pressable> child must have an interactive ARIA role.`)}},[n]);let o=a.props.ref;return F.cloneElement(a,{...c(r,i,a.props),ref:m(o,n)})})})))()}function R(e){return(0,z.jsx)(I,{...e})}var z;function B(){return(B=e((()=>{a(),L(),z=n()})))()}var V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{r(),V=a(),k(),B(),T(),D(),C(),y(),x(),j(),N(),H=n(),U=i.meta({title:`Overlays/OverlayTrigger`,component:A,parameters:{layout:`centered`},args:{children:void 0},argTypes:{...P,children:{control:!1,description:"The trigger element followed by the overlay element (e.g. `Popover` or `Modal`)."},type:{control:`select`,description:"The kind of overlay it opens. Sets the trigger's `aria-haspopup`, so assistive technology announces what pressing it will do.",options:[`dialog`,`menu`,`listbox`,`tree`,`grid`]}}}),W=U.story({render:e=>(0,H.jsxs)(A,{...e,children:[(0,H.jsx)(w,{variant:`secondary`,children:`What's new?`}),(0,H.jsx)(E,{variant:`popup`,style:{width:`280px`},children:(0,H.jsxs)(S,{$direction:`column`,$gap:`2`,children:[(0,H.jsx)(M,{$size:`4`,$weight:`bold`,children:`New this week`}),(0,H.jsx)(M,{$size:`3`,$color:`text-clr-secondary`,children:`Search is faster, and you can now pin your favorite projects.`})]})})]})}),G=U.story({render:e=>(0,H.jsxs)(A,{...e,children:[(0,H.jsx)(w,{children:`Delete project`}),(0,H.jsx)(O,{$width:`420px`,children:e=>(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)(O.Header,{children:[(0,H.jsx)(O.Title,{children:`Delete project?`}),(0,H.jsx)(b,{icon:`close`,variant:`ghost`,"aria-label":`Close`,onPress:e})]}),(0,H.jsx)(O.Body,{children:(0,H.jsx)(M,{$size:`3`,children:`This deletes the project and everything in it. You can't undo this.`})}),(0,H.jsxs)(O.Footer,{children:[(0,H.jsx)(w,{variant:`secondary`,onPress:e,children:`Cancel`}),(0,H.jsx)(w,{variant:`error`,onPress:e,children:`Delete`})]})]})})]}),parameters:{docs:{story:{inline:!1,height:`320px`}}}}),K=U.story({render:function(e){let[t,n]=(0,V.useState)(!1);return(0,H.jsxs)(S,{$direction:`column`,$align:`center`,$gap:`3`,children:[(0,H.jsxs)(A,{...e,isOpen:t,onOpenChange:n,children:[(0,H.jsx)(w,{variant:`secondary`,children:`Toggle details`}),(0,H.jsx)(E,{variant:`popup`,children:(0,H.jsx)(M,{$size:`3`,children:`Details go here.`})})]}),(0,H.jsxs)(M,{$size:`3`,$color:`text-clr-secondary`,children:[`The popover is `,t?`open`:`closed`,`.`]})]})}}),q=U.story({render:e=>(0,H.jsxs)(A,{...e,children:[(0,H.jsx)(R,{children:(0,H.jsx)(`span`,{role:`button`,tabIndex:0,"aria-label":`Account`,style:{display:`grid`,placeItems:`center`,width:`40px`,height:`40px`,borderRadius:`50%`,background:`var(--accent-clr)`,color:`var(--text-clr-on-accent)`,fontWeight:`bold`,cursor:`pointer`},children:`AL`})}),(0,H.jsx)(E,{variant:`popup`,children:(0,H.jsxs)(S,{$direction:`column`,$gap:`1`,children:[(0,H.jsx)(M,{$size:`4`,$weight:`bold`,children:`Ada Lovelace`}),(0,H.jsx)(M,{$size:`3`,$color:`text-clr-secondary`,children:`ada@example.com`})]})})]})}),J=[`Primary`,`WithModal`,`Controlled`,`CustomTriggerTarget`],W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <OverlayTrigger {...args}>
      <Button variant="secondary">What's new?</Button>
      <Popover variant="popup" style={{ width: "280px" }}>
        <Flex $direction="column" $gap="2">
          <Text $size="4" $weight="bold">
            New this week
          </Text>
          <Text $size="3" $color="text-clr-secondary">
            Search is faster, and you can now pin your favorite projects.
          </Text>
        </Flex>
      </Popover>
    </OverlayTrigger>
  ),
})`,...W.input.parameters?.docs?.source},description:{story:"`OverlayTrigger` takes two children: the trigger, then the overlay. Pressing\nthe trigger opens the overlay; it closes on Escape, or for a popover, a\nclick outside. The trigger can be any component that handles presses, like\n`Button` or `IconButton`.",...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <OverlayTrigger {...args}>
      <Button>Delete project</Button>
      <Modal $width="420px">
        {(close) => (
          <>
            <Modal.Header>
              <Modal.Title>Delete project?</Modal.Title>
              <IconButton
                icon="close"
                variant="ghost"
                aria-label="Close"
                onPress={close}
              />
            </Modal.Header>
            <Modal.Body>
              <Text $size="3">
                This deletes the project and everything in it. You can't undo
                this.
              </Text>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onPress={close}>
                Cancel
              </Button>
              <Button variant="error" onPress={close}>
                Delete
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </OverlayTrigger>
  ),
  parameters: {
    docs: {
      // An open modal covers the page, so keep it in an iframe.
      story: { inline: false, height: "320px" },
    },
  },
})`,...G.input.parameters?.docs?.source},description:{story:"The same trigger opens a `Modal`. Pass the modal's children as a function\nto get `close`, and call it from the modal's buttons.",...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function ControlledTrigger(args) {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <Flex $direction="column" $align="center" $gap="3">
        <OverlayTrigger {...args} isOpen={isOpen} onOpenChange={setIsOpen}>
          <Button variant="secondary">Toggle details</Button>
          <Popover variant="popup">
            <Text $size="3">Details go here.</Text>
          </Popover>
        </OverlayTrigger>
        <Text $size="3" $color="text-clr-secondary">
          The popover is {isOpen ? "open" : "closed"}.
        </Text>
      </Flex>
    );
  },
})`,...K.input.parameters?.docs?.source},description:{story:"By default the trigger keeps the open state itself. To control it, pass\n`isOpen` and `onOpenChange`, here so the page can show whether it's open.\n`defaultOpen` opens it on the first render instead.",...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <OverlayTrigger {...args}>
      <Pressable>
        <span
          role="button"
          tabIndex={0}
          aria-label="Account"
          style={{
            display: "grid",
            placeItems: "center",
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: "var(--accent-clr)",
            color: "var(--text-clr-on-accent)",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          AL
        </span>
      </Pressable>
      <Popover variant="popup">
        <Flex $direction="column" $gap="1">
          <Text $size="4" $weight="bold">
            Ada Lovelace
          </Text>
          <Text $size="3" $color="text-clr-secondary">
            ada@example.com
          </Text>
        </Flex>
      </Popover>
    </OverlayTrigger>
  ),
})`,...q.input.parameters?.docs?.source},description:{story:'To use an element that isn\'t a component like `Button` as the trigger,\nwrap it in `Pressable`. The element must still be focusable and have an\ninteractive role, as this one does with `tabIndex={0}` and `role="button"`,\nso keyboard and screen reader users can use it.',...q.input.parameters?.docs?.description}}}})))()}Y();export{K as Controlled,q as CustomTriggerTarget,W as Primary,G as WithModal,J as __namedExportsOrder};