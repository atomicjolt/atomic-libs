import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{kt as n,lt as r}from"./iframe-sb4HCJml.js";import{i,n as a,r as o,t as s}from"./useObjectRef-CPg0FDX0.js";import{C as c,Q as l,Z as u,i as d,n as f,x as p}from"./useFocusable-DA_BfGf2.js";import{s as m}from"./utils-BtBvqRAq.js";import{n as h,t as g}from"./usePress-C0AibxAY.js";import{n as _,t as v}from"./IconButton.component-DE8mXPEY.js";import{n as y,t as b}from"./Flex.component-DTw3F0Bx.js";import{n as x,t as S}from"./Button.component-DxEnXpVZ.js";import{n as C,t as w}from"./Popover.component-D3X2iOn5.js";import{n as T,t as E}from"./Modal.component-Z2TS27gg.js";import{n as D,t as O}from"./OverlayTrigger.component-BCRYjGsY.js";import{n as k,t as A}from"./Text.component-D29pektz.js";import{h as j,w as M}from"./helpers-BGzvtJ43.js";var N,P;function F(){return(F=e((()=>{h(),d(),a(),l(),c(),i(),N=t(n(),1),P=N.forwardRef(({children:e,...t},n)=>{n=s(n);let{pressProps:r}=g({...t,ref:n}),{focusableProps:i}=f(t,n),a=N.Children.only(e);(0,N.useEffect)(()=>{let e=n.current;if(!e||!(e instanceof u(e).Element))console.error(`<Pressable> child must forward its ref to a DOM element.`);else if(!p(e))console.warn(`<Pressable> child must be focusable. Please ensure the tabIndex prop is passed through.`);else if(e.localName!==`button`&&e.localName!==`input`&&e.localName!==`select`&&e.localName!==`textarea`&&e.localName!==`a`&&e.localName!==`area`&&e.localName!==`summary`){let t=e.getAttribute(`role`);t?t!==`application`&&t!==`button`&&t!==`checkbox`&&t!==`combobox`&&t!==`gridcell`&&t!==`link`&&t!==`menuitem`&&t!==`menuitemcheckbox`&&t!==`menuitemradio`&&t!==`option`&&t!==`radio`&&t!==`searchbox`&&t!==`separator`&&t!==`slider`&&t!==`spinbutton`&&t!==`switch`&&t!==`tab`&&t!==`textbox`&&t!==`treeitem`&&console.warn(`<Pressable> child must have an interactive ARIA role. Got "${t}".`):console.warn(`<Pressable> child must have an interactive ARIA role.`)}},[n]);let c=a.props.ref;return N.cloneElement(a,{...o(r,i,a.props),ref:m(c,n)})})})))()}function I(e){return(0,L.jsx)(P,{...e})}var L;function R(){return(R=e((()=>{n(),F(),L=r();try{I.displayName=`Pressable`,I.__docgenInfo={description:"Wraps a react element to make it respond to press events like `Button` does",displayName:`Pressable`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Overlays/OverlayTrigger/Pressable.tsx`,methods:[],props:{},tags:{}}}catch{}})))()}var z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{z=n(),D(),R(),C(),T(),x(),_(),y(),k(),M(),B=r(),V={title:`Overlays/OverlayTrigger`,component:O,parameters:{layout:`centered`},argTypes:{...j,children:{control:!1,description:"The trigger element followed by the overlay element (e.g. `Popover` or `Modal`)."},type:{control:`select`,description:"The kind of overlay it opens. Sets the trigger's `aria-haspopup`, so assistive technology announces what pressing it will do.",options:[`dialog`,`menu`,`listbox`,`tree`,`grid`]}}},H={render:e=>(0,B.jsxs)(O,{...e,children:[(0,B.jsx)(S,{variant:`secondary`,children:`What's new?`}),(0,B.jsx)(w,{variant:`popup`,style:{width:`280px`},children:(0,B.jsxs)(b,{$direction:`column`,$gap:`2`,children:[(0,B.jsx)(A,{$size:`4`,$weight:`bold`,children:`New this week`}),(0,B.jsx)(A,{$size:`3`,$color:`text-clr-secondary`,children:`Search is faster, and you can now pin your favorite projects.`})]})})]})},U={render:e=>(0,B.jsxs)(O,{...e,children:[(0,B.jsx)(S,{children:`Delete project`}),(0,B.jsx)(E,{$width:`420px`,children:e=>(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(E.Header,{children:[(0,B.jsx)(E.Title,{children:`Delete project?`}),(0,B.jsx)(v,{icon:`close`,variant:`ghost`,"aria-label":`Close`,onPress:e})]}),(0,B.jsx)(E.Body,{children:(0,B.jsx)(A,{$size:`3`,children:`This deletes the project and everything in it. You can't undo this.`})}),(0,B.jsxs)(E.Footer,{children:[(0,B.jsx)(S,{variant:`secondary`,onPress:e,children:`Cancel`}),(0,B.jsx)(S,{variant:`error`,onPress:e,children:`Delete`})]})]})})]}),parameters:{docs:{story:{inline:!1,height:`320px`}}}},W={render:function(e){let[t,n]=(0,z.useState)(!1);return(0,B.jsxs)(b,{$direction:`column`,$align:`center`,$gap:`3`,children:[(0,B.jsxs)(O,{...e,isOpen:t,onOpenChange:n,children:[(0,B.jsx)(S,{variant:`secondary`,children:`Toggle details`}),(0,B.jsx)(w,{variant:`popup`,children:(0,B.jsx)(A,{$size:`3`,children:`Details go here.`})})]}),(0,B.jsxs)(A,{$size:`3`,$color:`text-clr-secondary`,children:[`The popover is `,t?`open`:`closed`,`.`]})]})}},G={render:e=>(0,B.jsxs)(O,{...e,children:[(0,B.jsx)(I,{children:(0,B.jsx)(`span`,{role:`button`,tabIndex:0,"aria-label":`Account`,style:{display:`grid`,placeItems:`center`,width:`40px`,height:`40px`,borderRadius:`50%`,background:`var(--accent-clr)`,color:`var(--text-clr-on-accent)`,fontWeight:`bold`,cursor:`pointer`},children:`AL`})}),(0,B.jsx)(w,{variant:`popup`,children:(0,B.jsxs)(b,{$direction:`column`,$gap:`1`,children:[(0,B.jsx)(A,{$size:`4`,$weight:`bold`,children:`Ada Lovelace`}),(0,B.jsx)(A,{$size:`3`,$color:`text-clr-secondary`,children:`ada@example.com`})]})})]})},K=[`Primary`,`WithModal`,`Controlled`,`CustomTriggerTarget`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: args => <OverlayTrigger {...args}>
      <Button variant="secondary">What's new?</Button>
      <Popover variant="popup" style={{
      width: "280px"
    }}>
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
}`,...H.parameters?.docs?.source},description:{story:"`OverlayTrigger` takes two children: the trigger, then the overlay. Pressing\nthe trigger opens the overlay; it closes on Escape, or for a popover, a\nclick outside. The trigger can be any component that handles presses, like\n`Button` or `IconButton`.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: args => <OverlayTrigger {...args}>
      <Button>Delete project</Button>
      <Modal $width="420px">
        {close => <>
            <Modal.Header>
              <Modal.Title>Delete project?</Modal.Title>
              <IconButton icon="close" variant="ghost" aria-label="Close" onPress={close} />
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
          </>}
      </Modal>
    </OverlayTrigger>,
  parameters: {
    docs: {
      // An open modal covers the page, so keep it in an iframe.
      story: {
        inline: false,
        height: "320px"
      }
    }
  }
}`,...U.parameters?.docs?.source},description:{story:"The same trigger opens a `Modal`. Pass the modal's children as a function\nto get `close`, and call it from the modal's buttons.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: function ControlledTrigger(args) {
    const [isOpen, setIsOpen] = useState(false);
    return <Flex $direction="column" $align="center" $gap="3">
        <OverlayTrigger {...args} isOpen={isOpen} onOpenChange={setIsOpen}>
          <Button variant="secondary">Toggle details</Button>
          <Popover variant="popup">
            <Text $size="3">Details go here.</Text>
          </Popover>
        </OverlayTrigger>
        <Text $size="3" $color="text-clr-secondary">
          The popover is {isOpen ? "open" : "closed"}.
        </Text>
      </Flex>;
  }
}`,...W.parameters?.docs?.source},description:{story:"By default the trigger keeps the open state itself. To control it, pass\n`isOpen` and `onOpenChange`, here so the page can show whether it's open.\n`defaultOpen` opens it on the first render instead.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: args => <OverlayTrigger {...args}>
      <Pressable>
        <span role="button" tabIndex={0} aria-label="Account" style={{
        display: "grid",
        placeItems: "center",
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        background: "var(--accent-clr)",
        color: "var(--text-clr-on-accent)",
        fontWeight: "bold",
        cursor: "pointer"
      }}>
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
}`,...G.parameters?.docs?.source},description:{story:'To use an element that isn\'t a component like `Button` as the trigger,\nwrap it in `Pressable`. The element must still be focusable and have an\ninteractive role, as this one does with `tabIndex={0}` and `role="button"`,\nso keyboard and screen reader users can use it.',...G.parameters?.docs?.description}}}})))()}q();export{W as Controlled,G as CustomTriggerTarget,H as Primary,U as WithModal,K as __namedExportsOrder,V as default};