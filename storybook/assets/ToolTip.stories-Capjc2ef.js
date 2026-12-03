import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as n,P as r,R as i,dt as a,ft as o,n as s,r as c,v as l,z as u}from"./iframe-Dr8HJHax.js";import{c as d,f,i as p,l as m,p as h,r as g}from"./useObjectRef-xqt-c1C7.js";import{c as _,o as ee,r as te}from"./focusSafely-BkDF7C_t.js";import{i as ne,n as re,r as ie,t as ae}from"./utils-Xr9FwcOv.js";import{n as oe,t as se}from"./filterDOMProps-PICRmxyX.js";import{n as ce,t as le}from"./useOverlayPosition-BxVpnzSV.js";import{n as ue,r as de}from"./useRenderProps-DKVCi9C1.js";import{n as fe,t as pe}from"./mixins-598yE0wi.js";import{i as v,n as me,t as he}from"./useFocusable-BBB6VakE.js";import{n as ge,t as _e}from"./useHover-c0ltMKGZ.js";import{n as ve,t as ye}from"./MaterialIcon.component-Dc-ZhDQ9.js";import{n as be,t as y}from"./Button.component-e_FcEBtC.js";import{a as xe,i as Se,n as Ce,t as we}from"./useOverlayTriggerState-BPU9cKnY.js";import{n as Te,t as Ee}from"./Provider-BQ8JLy6O.js";import{n as De,t as Oe}from"./TextInput.component-nAgbAXDY.js";function ke(e,t=!0){let[n,r]=(0,S.useState)(!0),i=n&&t;return f(()=>{if(i&&e.current&&`getAnimations`in e.current)for(let t of e.current.getAnimations())t instanceof CSSTransition&&t.cancel()},[e,i]),b(e,i,(0,S.useCallback)(()=>r(!1),[])),i}function Ae(e,t){let[n,r]=(0,S.useState)(t?`open`:`closed`);switch(n){case`open`:t||r(`exiting`);break;case`closed`:case`exiting`:t&&r(`open`)}let i=n===`exiting`;return b(e,i,(0,S.useCallback)(()=>{r(e=>e===`exiting`?`closed`:e)},[])),i}function b(e,t,n){f(()=>{if(t&&e.current){if(!(`getAnimations`in e.current)){n();return}let t=e.current.getAnimations();if(t.length===0){n();return}let r=!1;return Promise.all(t.map(e=>e.finished)).then(()=>{r||(0,x.flushSync)(()=>{n()})}).catch(()=>{}),()=>{r=!0}}},[e,t,n])}var x,S;function C(){return(C=e((()=>{h(),x=o(),S=n()})))()}function je(e={}){let{delay:t=T,closeDelay:n=E}=e,{isOpen:r,open:i,close:a}=we(e),o=(0,w.useMemo)(()=>`${++O}`,[]),s=(0,w.useRef)(null),c=(0,w.useRef)(a),l=()=>{D[o]=f},u=()=>{for(let e in D)e!==o&&(D[e](!0),delete D[e])},d=()=>{s.current&&clearTimeout(s.current),s.current=null,u(),l(),k=!0,i(),A&&=(clearTimeout(A),null),j&&=(clearTimeout(j),null)},f=e=>{e||n<=0?(s.current&&clearTimeout(s.current),s.current=null,c.current()):s.current||=setTimeout(()=>{s.current=null,c.current()},n),A&&=(clearTimeout(A),null),k&&(j&&clearTimeout(j),j=setTimeout(()=>{delete D[o],j=null,k=!1},Math.max(E,n)))},p=()=>{u(),l(),!r&&!A&&!k?A=setTimeout(()=>{A=null,k=!0,d()},t):r||d()};return(0,w.useEffect)(()=>{c.current=a},[a]),(0,w.useEffect)(()=>()=>{s.current&&clearTimeout(s.current),D[o]&&delete D[o]},[o]),{isOpen:r,open:e=>{!e&&t>0&&!s.current?p():d()},close:f}}var w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{w=n(),Ce(),T=1500,E=500,D={},O=0,k=!1,A=null,j=null})))()}function Me(e,t){let n=se(e,{labelable:!0}),{hoverProps:r}=_e({onHoverStart:()=>t?.open(!0),onHoverEnd:()=>t?.close()});return{tooltipProps:g(n,r,{role:`tooltip`})}}function Ne(){return(Ne=e((()=>{oe(),p(),ge()})))()}function Pe(e,t,n){let{isDisabled:r,trigger:i}=e,a=d(),o=(0,N.useRef)(!1),s=(0,N.useRef)(!1),c=()=>{(o.current||s.current)&&t.open(s.current)},l=e=>{!o.current&&!s.current&&t.close(e)};(0,N.useEffect)(()=>{let e=e=>{n&&n.current&&e.key===`Escape`&&(e.stopPropagation(),t.close(!0))};if(t.isOpen)return document.addEventListener(`keydown`,e,!0),()=>{document.removeEventListener(`keydown`,e,!0)}},[n,t]);let u=()=>{i!==`focus`&&(te()===`pointer`?o.current=!0:o.current=!1,c())},f=()=>{i!==`focus`&&(s.current=!1,o.current=!1,l())},p=()=>{s.current=!1,o.current=!1,l(!0)},m=()=>{ee()&&(s.current=!0,c())},h=()=>{s.current=!1,o.current=!1,l(!0)},{hoverProps:_}=_e({isDisabled:r,onHoverStart:u,onHoverEnd:f}),{focusableProps:ne}=me({isDisabled:r,onFocus:m,onBlur:h},n);return{triggerProps:{"aria-describedby":t.isOpen?a:void 0,...g(ne,_,{onPointerDown:p,onKeyDown:p,tabIndex:void 0})},tooltipProps:{id:a}}}var N;function Fe(){return(Fe=e((()=>{_(),ge(),v(),m(),p(),N=n()})))()}var P,F;function Ie(){return(Ie=e((()=>{pe(),u(),P=i.div`
  position: absolute;
  background-color: var(--tooltip-bg-clr);
  border-radius: var(--tooltip-arrow-radius, 2px);
  width: 12px;
  height: 12px;
  rotate: 45deg;
  z-index: 999;
`,F=i.div`
  ${fe.Regular}
  background-color: var(--tooltip-bg-clr);
  color: var(--tooltip-text-clr);
  border-radius: var(--tooltip-radius, 5px);
  padding: var(--tooltip-padding-vert, 8px) var(--tooltip-padding-horiz, 8px);
  font-size: var(--tooltip-font-size, 1.3rem);
  font-weight: var(--tooltip-font-weight, normal);
  line-height: 1.4;
  max-width: 300px;
  z-index: 1000;

  &[data-placement="top"] {
    --translateY: -4px;

    ${P} {
      translate: -50% 0;
      bottom: -4px;
    }
  }

  &[data-placement="bottom"] {
    --translateY: 4px;

    ${P} {
      translate: -50% 0;
      top: -4px;
    }
  }

  &[data-placement="left"] {
    --translateX: -4px;

    ${P} {
      translate: 0 -50%;
      right: -4px;
    }
  }

  &[data-placement="right"] {
    --translateX: 4px;

    ${P} {
      translate: 0 -50%;
      left: -4px;
    }
  }

  /* Open. [data-entering] (on mount) and [data-exiting] (while closing) hold
     the hidden styles; the transition runs between them and this. */
  opacity: 1;
  translate: var(--translateX, 0) var(--translateY, 0);
  transition:
    translate ${e=>e.$transitionDuration}ms,
    opacity ${e=>e.$transitionDuration}ms;

  &[data-entering],
  &[data-exiting] {
    opacity: 0;
    translate: 0 0;
  }

  &[data-exiting] {
    pointer-events: none;
  }
`,i.span``})))()}var Le,I,L;function R(){return(R=e((()=>{Le=t(n(),1),re(),I=ae(),L=Le.createContext(null)})))()}function z(e){let t=(0,B.useRef)(null);[e,t]=ne(I,e,t);let{triggerRef:n,transitionDuration:r=300,...i}=e,a=(0,B.useContext)(L),o=Ae(t,a.isOpen),{tooltipProps:s}=Me({...i},a),{overlayProps:c,arrowProps:l,placement:u}=le({targetRef:n,overlayRef:t,isOpen:a.isOpen||o,placement:e.placement||`top`,offset:e.offset??2,crossOffset:e.crossOffset,arrowBoundaryOffset:e.arrowBoundaryOffset,shouldFlip:e.shouldFlip}),d=de({componentClassName:`aje-tooltip`,...e});if(!a.isOpen&&!o)return null;let f=g(c,s,d);return(0,V.jsx)(Se,{children:(0,V.jsxs)(Re,{overlayRef:t,isExiting:o,transitionDuration:r,placement:u??void 0,...f,style:{...f.style,zIndex:100001},children:[d.children,(0,V.jsx)(P,{...l})]})})}function Re({overlayRef:e,isExiting:t,transitionDuration:n,placement:r,...i}){let a=ke(e);return(0,V.jsx)(F,{ref:e,$transitionDuration:n,"data-entering":a||void 0,"data-exiting":t||void 0,"data-placement":r??void 0,...i})}var B,V;function ze(){return(ze=e((()=>{B=n(),xe(),ce(),Ne(),Ie(),R(),ie(),p(),C(),ue(),V=a()})))()}function H(e){let{delay:t=0,closeDelay:n=0,...r}=e,i=je({delay:t,closeDelay:n,...r}),a=(0,Be.useRef)(null),{triggerProps:o,tooltipProps:s}=Pe(e,i,a);return(0,U.jsx)(Ee,{values:[[L.Provider,i],[I.Provider,{...s,triggerRef:a}]],children:(0,U.jsx)(he,{...o,ref:a,children:e.children})})}var Be,U;function Ve(){return(Ve=e((()=>{Be=t(n(),1),M(),Fe(),v(),Te(),R(),U=a()})))()}function He(e){let{children:t}=e,n=W.Children.only(t),r=(0,W.useRef)(null),{focusableProps:i}=me({},r);return W.cloneElement(n,{...n.props,...i,ref:r})}var W;function Ue(){return(Ue=e((()=>{W=t(n(),1),v()})))()}var G,K,q,J,Y,X,Z,Q,We;function $(){return($=e((()=>{s(),n(),ze(),Ue(),Ve(),be(),De(),ve(),l(),G=a(),K=c.type().meta({title:`Overlays/ToolTip`,args:{target:(0,G.jsx)(y,{children:`Hover Me`}),children:`This is the tooltip content`},component:z,subcomponents:{ToolTipTrigger:H,ToolTipTarget:He},parameters:{layout:`centered`,cssprops:{tooltip:r}},argTypes:{target:{table:{disable:!0}},triggerRef:{table:{disable:!0}},trigger:{description:"By default, open for both focus and hover. Can be set to only open on focus. Set on `ToolTipTrigger`.",control:`select`,options:[`focus`,null]},delay:{control:`number`,description:"Delay in milliseconds before the tooltip appears. Set on `ToolTipTrigger`.",table:{defaultValue:{summary:`0`}}},closeDelay:{control:`number`,description:"Delay in milliseconds before the tooltip disappears. Set on `ToolTipTrigger`.",table:{defaultValue:{summary:`0`}}},defaultOpen:{control:`boolean`,description:"Whether the tooltip should be open by default. Set on `ToolTipTrigger`."},isDisabled:{control:`boolean`,description:"Whether the tooltip should be disabled. Set on `ToolTipTrigger`."},isOpen:{control:`boolean`,description:"Control the open state of the tooltip manually. Set on `ToolTipTrigger`."},onOpenChange:{action:`onOpenChange`,description:"Callback for when the tooltip open state changes. Set on `ToolTipTrigger`.",table:{category:`Events`}},offset:{control:`number`,description:`The offset of the tooltip from the trigger`,table:{defaultValue:{summary:`2`}}}}}),q=K.story({render:e=>{let{isOpen:t,defaultOpen:n,delay:r,closeDelay:i,onOpenChange:a,isDisabled:o,trigger:s,target:c,...l}=e;return(0,G.jsxs)(H,{isOpen:t,defaultOpen:n,delay:r,closeDelay:i,isDisabled:o,trigger:s,onOpenChange:a,children:[c,(0,G.jsx)(z,{...l})]})}}),J=K.story({...q.input,args:{defaultOpen:!0}}),Y=K.story({...q.input,args:{target:(0,G.jsx)(Oe,{label:`Label`}),placement:`bottom`}}),X=K.story({...q.input,args:{target:(0,G.jsx)(He,{children:(0,G.jsx)(`h1`,{children:`Hover Me`})})}}),Z=K.story({...q.input,args:{target:(0,G.jsx)(ye,{icon:`info`,size:`large`,variant:`outlined`,isFocusable:!0})}}),Q=K.story({render:({delay:e,closeDelay:t})=>(0,G.jsxs)(`div`,{style:{display:`flex`,gap:`12px`},children:[(0,G.jsxs)(H,{delay:e,closeDelay:t,children:[(0,G.jsx)(y,{children:`Hover me first`}),(0,G.jsx)(z,{children:`I wait for the delay.`})]}),(0,G.jsxs)(H,{delay:e,closeDelay:t,children:[(0,G.jsx)(y,{children:`Then me`}),(0,G.jsx)(z,{children:`I open right away while tooltips are warm.`})]})]}),args:{delay:1e3,closeDelay:500},argTypes:{children:{table:{disable:!0}}}}),We=[`Primary`,`DefaultOpen`,`InputTarget`,`WithCustomTarget`,`IconWithTooltip`,`WarmupAndCooldown`],q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => {
    const {
      isOpen,
      defaultOpen,
      delay,
      closeDelay,
      onOpenChange,
      isDisabled,
      trigger,
      target,
      ...rest
    } = args;

    return (
      <ToolTipTrigger
        isOpen={isOpen}
        defaultOpen={defaultOpen}
        delay={delay}
        closeDelay={closeDelay}
        isDisabled={isDisabled}
        trigger={trigger}
        onOpenChange={onOpenChange}
      >
        {target}
        <ToolTip {...rest} />
      </ToolTipTrigger>
    );
  },
})`,...q.input.parameters?.docs?.source},description:{story:'Hover or focus the button. A `ToolTipTrigger` takes two children: the\ntarget, then the `ToolTip`. Controls marked "Set on `ToolTipTrigger`" are\nthe trigger\'s props.',...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    defaultOpen: true,
  },
})`,...J.input.parameters?.docs?.source},description:{story:"`defaultOpen` on `ToolTipTrigger` opens the tooltip on the first render.\nAfter that it opens and closes as usual.",...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    target: <TextInput label="Label" />,
    placement: "bottom",
  },
})`,...Y.input.parameters?.docs?.source},description:{story:'Inputs work as targets too: the tooltip opens when the field is hovered or\nfocused. `placement="bottom"` keeps it clear of the label.',...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    target: (
      <ToolTipTarget>
        <h1>Hover Me</h1>
      </ToolTipTarget>
    ),
  },
})`,...X.input.parameters?.docs?.source},description:{story:`To use an element that isn't focusable, like this heading, wrap it in
\`ToolTipTarget\`. It makes the element focusable, so keyboard users can open
the tooltip too.`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    target: (
      <MaterialIcon icon="info" size="large" variant="outlined" isFocusable />
    ),
  },
})`,...Z.input.parameters?.docs?.source},description:{story:"An icon on its own isn't focusable. Set `isFocusable` on `MaterialIcon` so\nkeyboard users can reach its tooltip.",...Z.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  render: ({ delay, closeDelay }) => (
    <div style={{ display: "flex", gap: "12px" }}>
      <ToolTipTrigger delay={delay} closeDelay={closeDelay}>
        <Button>Hover me first</Button>
        <ToolTip>I wait for the delay.</ToolTip>
      </ToolTipTrigger>
      <ToolTipTrigger delay={delay} closeDelay={closeDelay}>
        <Button>Then me</Button>
        <ToolTip>I open right away while tooltips are warm.</ToolTip>
      </ToolTipTrigger>
    </div>
  ),
  args: {
    delay: 1000,
    closeDelay: 500,
  },
  // The tooltips' content is fixed here, so hide the content control.
  argTypes: {
    children: { table: { disable: true } },
  },
})`,...Q.input.parameters?.docs?.source},description:{story:'With a `delay`, the first tooltip waits before opening. Once one has\nopened, tooltips are "warmed up": hover another target and its tooltip\nopens immediately. They stay warm until 500ms (or `closeDelay`, if longer)\nafter the last one closes. Here, hover the first button, wait for its\ntooltip, then move to the second.\n\n`delay` and `closeDelay` are 0 by default, so this only applies when you set\na delay. Keyboard focus always opens a tooltip immediately.',...Q.input.parameters?.docs?.description}}}})))()}$();export{J as DefaultOpen,Z as IconWithTooltip,Y as InputTarget,q as Primary,Q as WarmupAndCooldown,X as WithCustomTarget,We as __namedExportsOrder};