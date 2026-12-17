import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as n,Rt as r,St as i,n as a,r as o,zt as s}from"./iframe-DXHPnTil.js";import{i as c,n as l,r as u,t as d}from"./useObjectRef-BKU6Sz5l.js";import{U as f,W as p,h as m,p as h}from"./focusSafely-Iovxok1S.js";import{s as g}from"./utils-Y9KeazpX.js";import{n as _,t as v}from"./usePress-BBciuGv6.js";import{i as y,n as b}from"./useFocusable-W_qxoJLs.js";import{n as x,t as S}from"./IconButton.component-BKE3W_tE.js";import{n as C,t as w}from"./Flex.component-BMiGK84B.js";import{n as T,t as E}from"./Button.component-DewGRuew.js";import{n as D,t as O}from"./Popover.component-BqagO97d.js";import{n as k,t as A}from"./Modal.component-DbBBfwo-.js";import{c as j,f as M}from"./helpers-CEMSm09r.js";import{n as N,t as P}from"./Text.component-BECh2W-2.js";import{n as F,t as I}from"./OverlayTrigger.component-Cauns-PD.js";var L,R;function z(){return(z=e((()=>{_(),y(),l(),p(),m(),c(),L=t(r(),1),R=L.forwardRef(({children:e,...t},n)=>{n=d(n);let{pressProps:r}=v({...t,ref:n}),{focusableProps:i}=b(t,n),a=L.Children.only(e);(0,L.useEffect)(()=>{let e=n.current;if(!e||!(e instanceof f(e).Element))console.error(`<Pressable> child must forward its ref to a DOM element.`);else if(!h(e))console.warn(`<Pressable> child must be focusable. Please ensure the tabIndex prop is passed through.`);else if(e.localName!==`button`&&e.localName!==`input`&&e.localName!==`select`&&e.localName!==`textarea`&&e.localName!==`a`&&e.localName!==`area`&&e.localName!==`summary`){let t=e.getAttribute(`role`);t?t!==`application`&&t!==`button`&&t!==`checkbox`&&t!==`combobox`&&t!==`gridcell`&&t!==`link`&&t!==`menuitem`&&t!==`menuitemcheckbox`&&t!==`menuitemradio`&&t!==`option`&&t!==`radio`&&t!==`searchbox`&&t!==`separator`&&t!==`slider`&&t!==`spinbutton`&&t!==`switch`&&t!==`tab`&&t!==`textbox`&&t!==`treeitem`&&console.warn(`<Pressable> child must have an interactive ARIA role. Got "${t}".`):console.warn(`<Pressable> child must have an interactive ARIA role.`)}},[n]);let o=a.props.ref;return L.cloneElement(a,{...u(r,i,a.props),ref:g(o,n)})})})))()}function B(e){return(0,V.jsx)(R,{...e})}var V;function H(){return(H=e((()=>{r(),z(),V=i()})))()}var U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{s(),a(),U=r(),F(),H(),D(),k(),T(),x(),C(),N(),M(),W=i(),n(),{fn:G}=__STORYBOOK_MODULE_TEST__,K=o.meta({title:`Overlays/OverlayTrigger`,component:I,parameters:{layout:`centered`},args:{onOpenChange:G(),children:void 0},argTypes:{...j,children:{control:!1,description:"The trigger element followed by the overlay element (e.g. `Popover` or `Modal`)."},type:{control:`select`,description:"The kind of overlay it opens. Sets the trigger's `aria-haspopup`, so assistive technology announces what pressing it will do.",options:[`dialog`,`menu`,`listbox`,`tree`,`grid`]}}}),q=K.story({render:e=>(0,W.jsxs)(I,{...e,children:[(0,W.jsx)(E,{variant:`secondary`,children:`What's new?`}),(0,W.jsx)(O,{variant:`popup`,style:{width:`280px`},children:(0,W.jsxs)(w,{$direction:`column`,$gap:`2`,children:[(0,W.jsx)(P,{$size:`4`,$weight:`bold`,children:`New this week`}),(0,W.jsx)(P,{$size:`3`,$color:`text-clr-secondary`,children:`Search is faster, and you can now pin your favorite projects.`})]})})]})}),J=K.story({render:e=>(0,W.jsxs)(I,{...e,children:[(0,W.jsx)(E,{children:`Delete project`}),(0,W.jsx)(A,{$width:`420px`,children:e=>(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(A.Header,{children:[(0,W.jsx)(A.Title,{children:`Delete project?`}),(0,W.jsx)(S,{icon:`close`,variant:`ghost`,"aria-label":`Close`,onPress:e})]}),(0,W.jsx)(A.Body,{children:(0,W.jsx)(P,{$size:`3`,children:`This deletes the project and everything in it. You can't undo this.`})}),(0,W.jsxs)(A.Footer,{children:[(0,W.jsx)(E,{variant:`secondary`,onPress:e,children:`Cancel`}),(0,W.jsx)(E,{variant:`error`,onPress:e,children:`Delete`})]})]})})]}),parameters:{docs:{story:{inline:!1,height:`320px`}}}}),Y=K.story({render:function(e){let[t,n]=(0,U.useState)(!1);return(0,W.jsxs)(w,{$direction:`column`,$align:`center`,$gap:`3`,children:[(0,W.jsxs)(I,{...e,isOpen:t,onOpenChange:n,children:[(0,W.jsx)(E,{variant:`secondary`,children:`Toggle details`}),(0,W.jsx)(O,{variant:`popup`,children:(0,W.jsx)(P,{$size:`3`,children:`Details go here.`})})]}),(0,W.jsxs)(P,{$size:`3`,$color:`text-clr-secondary`,children:[`The popover is `,t?`open`:`closed`,`.`]})]})}}),X=K.story({render:e=>(0,W.jsxs)(I,{...e,children:[(0,W.jsx)(B,{children:(0,W.jsx)(`span`,{role:`button`,tabIndex:0,"aria-label":`Account`,style:{display:`grid`,placeItems:`center`,width:`40px`,height:`40px`,borderRadius:`50%`,background:`var(--accent-clr)`,color:`var(--text-clr-on-accent)`,fontWeight:`bold`,cursor:`pointer`},children:`AL`})}),(0,W.jsx)(O,{variant:`popup`,children:(0,W.jsxs)(w,{$direction:`column`,$gap:`1`,children:[(0,W.jsx)(P,{$size:`4`,$weight:`bold`,children:`Ada Lovelace`}),(0,W.jsx)(P,{$size:`3`,$color:`text-clr-secondary`,children:`ada@example.com`})]})})]})}),Z=[`Primary`,`WithModal`,`Controlled`,`CustomTriggerTarget`],q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...q.input.parameters?.docs?.source},description:{story:"`OverlayTrigger` takes two children: the trigger, then the overlay. Pressing\nthe trigger opens the overlay; it closes on Escape, or for a popover, a\nclick outside. The trigger can be any component that handles presses, like\n`Button` or `IconButton`.",...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...J.input.parameters?.docs?.source},description:{story:"The same trigger opens a `Modal`. Pass the modal's children as a function\nto get `close`, and call it from the modal's buttons.",...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...Y.input.parameters?.docs?.source},description:{story:"By default the trigger keeps the open state itself. To control it, pass\n`isOpen` and `onOpenChange`, here so the page can show whether it's open.\n`defaultOpen` opens it on the first render instead.",...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...X.input.parameters?.docs?.source},description:{story:'To use an element that isn\'t a component like `Button` as the trigger,\nwrap it in `Pressable`. The element must still be focusable and have an\ninteractive role, as this one does with `tabIndex={0}` and `role="button"`,\nso keyboard and screen reader users can use it.',...X.input.parameters?.docs?.description}}}})))()}Q();export{Y as Controlled,X as CustomTriggerTarget,q as Primary,J as WithModal,Z as __namedExportsOrder};