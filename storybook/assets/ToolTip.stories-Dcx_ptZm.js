import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{M as n,N as r,O as i,f as a,kt as o,lt as s,ut as c}from"./iframe-CiBAhhf8.js";import{c as l,f as u,i as d,l as f,p,r as m}from"./useObjectRef-Bwa2zFAY.js";import{d as ee,g as te,i as h,m as ne,n as g,t as re}from"./useFocusable-0HkIp6pt.js";import{i as ie,n as ae,r as oe,t as se}from"./utils-DbZQtfJi.js";import{n as ce,t as le}from"./filterDOMProps-PICRmxyX.js";import{n as ue,t as de}from"./useOverlayPosition-B7SYIo9y.js";import{n as fe,r as pe}from"./useRenderProps-D7VLNukv.js";import{n as me,t as he}from"./mixins-HObExfSg.js";import{n as _,t as ge}from"./useHover-23OcV4Fa.js";import{n as _e,t as ve}from"./MaterialIcon.component-DGmmSm6q.js";import{n as ye,t as v}from"./Button.component-CGXtizLT.js";import{a as be,i as xe,n as Se,t as Ce}from"./useOverlayTriggerState-BDGJYmjh.js";import{n as we,t as Te}from"./Provider-D0imQUMR.js";import{n as Ee,t as De}from"./TextInput.component-BHBKCQTo.js";function Oe(e,t=!0){let[n,r]=(0,b.useState)(!0),i=n&&t;return u(()=>{if(i&&e.current&&`getAnimations`in e.current)for(let t of e.current.getAnimations())t instanceof CSSTransition&&t.cancel()},[e,i]),y(e,i,(0,b.useCallback)(()=>r(!1),[])),i}function ke(e,t){let[n,r]=(0,b.useState)(t?`open`:`closed`);switch(n){case`open`:t||r(`exiting`);break;case`closed`:case`exiting`:t&&r(`open`)}let i=n===`exiting`;return y(e,i,(0,b.useCallback)(()=>{r(e=>e===`exiting`?`closed`:e)},[])),i}function y(e,t,n){u(()=>{if(t&&e.current){if(!(`getAnimations`in e.current)){n();return}let t=e.current.getAnimations();if(t.length===0){n();return}let r=!1;return Promise.all(t.map(e=>e.finished)).then(()=>{r||(0,Ae.flushSync)(()=>{n()})}).catch(()=>{}),()=>{r=!0}}},[e,t,n])}var Ae,b;function x(){return(x=e((()=>{p(),Ae=c(),b=o()})))()}function je(e={}){let{delay:t=Me,closeDelay:n=C}=e,{isOpen:r,open:i,close:a}=Ce(e),o=(0,S.useMemo)(()=>`${++Ne}`,[]),s=(0,S.useRef)(null),c=(0,S.useRef)(a),l=()=>{w[o]=f},u=()=>{for(let e in w)e!==o&&(w[e](!0),delete w[e])},d=()=>{s.current&&clearTimeout(s.current),s.current=null,u(),l(),T=!0,i(),E&&=(clearTimeout(E),null),D&&=(clearTimeout(D),null)},f=e=>{e||n<=0?(s.current&&clearTimeout(s.current),s.current=null,c.current()):s.current||=setTimeout(()=>{s.current=null,c.current()},n),E&&=(clearTimeout(E),null),T&&(D&&clearTimeout(D),D=setTimeout(()=>{delete w[o],D=null,T=!1},Math.max(C,n)))},p=()=>{u(),l(),!r&&!E&&!T?E=setTimeout(()=>{E=null,T=!0,d()},t):r||d()};return(0,S.useEffect)(()=>{c.current=a},[a]),(0,S.useEffect)(()=>()=>{s.current&&clearTimeout(s.current),w[o]&&delete w[o]},[o]),{isOpen:r,open:e=>{!e&&t>0&&!s.current?p():d()},close:f}}var S,Me,C,w,Ne,T,E,D;function O(){return(O=e((()=>{S=o(),Se(),Me=1500,C=500,w={},Ne=0,T=!1,E=null,D=null})))()}function Pe(e,t){let n=le(e,{labelable:!0}),{hoverProps:r}=ge({onHoverStart:()=>t?.open(!0),onHoverEnd:()=>t?.close()});return{tooltipProps:m(n,r,{role:`tooltip`})}}function k(){return(k=e((()=>{ce(),d(),_()})))()}function Fe(e,t,n){let{isDisabled:r,trigger:i}=e,a=l(),o=(0,A.useRef)(!1),s=(0,A.useRef)(!1),c=()=>{(o.current||s.current)&&t.open(s.current)},u=e=>{!o.current&&!s.current&&t.close(e)};(0,A.useEffect)(()=>{let e=e=>{n&&n.current&&e.key===`Escape`&&(e.stopPropagation(),t.close(!0))};if(t.isOpen)return document.addEventListener(`keydown`,e,!0),()=>{document.removeEventListener(`keydown`,e,!0)}},[n,t]);let d=()=>{i!==`focus`&&(ee()===`pointer`?o.current=!0:o.current=!1,c())},f=()=>{i!==`focus`&&(s.current=!1,o.current=!1,u())},p=()=>{s.current=!1,o.current=!1,u(!0)},te=()=>{ne()&&(s.current=!0,c())},h=()=>{s.current=!1,o.current=!1,u(!0)},{hoverProps:re}=ge({isDisabled:r,onHoverStart:d,onHoverEnd:f}),{focusableProps:ie}=g({isDisabled:r,onFocus:te,onBlur:h},n);return{triggerProps:{"aria-describedby":t.isOpen?a:void 0,...m(ie,re,{onPointerDown:p,onKeyDown:p,tabIndex:void 0})},tooltipProps:{id:a}}}var A;function j(){return(j=e((()=>{te(),_(),h(),f(),d(),A=o()})))()}var M,N;function P(){return(P=e((()=>{he(),r(),M=n.div`
  position: absolute;
  background-color: var(--tooltip-bg-clr);
  border-radius: var(--tooltip-arrow-radius, 2px);
  width: 12px;
  height: 12px;
  rotate: 45deg;
  z-index: 999;
`,N=n.div`
  ${me.Regular}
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

    ${M} {
      translate: -50% 0;
      bottom: -4px;
    }
  }

  &[data-placement="bottom"] {
    --translateY: 4px;

    ${M} {
      translate: -50% 0;
      top: -4px;
    }
  }

  &[data-placement="left"] {
    --translateX: -4px;

    ${M} {
      translate: 0 -50%;
      right: -4px;
    }
  }

  &[data-placement="right"] {
    --translateX: 4px;

    ${M} {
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
`,n.span``})))()}var F,I,L;function R(){return(R=e((()=>{F=t(o(),1),ae(),I=se(),L=F.createContext(null)})))()}function z(e){let t=(0,B.useRef)(null);[e,t]=ie(I,e,t);let{triggerRef:n,transitionDuration:r=300,...i}=e,a=(0,B.useContext)(L),o=ke(t,a.isOpen),{tooltipProps:s}=Pe({...i},a),{overlayProps:c,arrowProps:l,placement:u}=de({targetRef:n,overlayRef:t,isOpen:a.isOpen||o,placement:e.placement||`top`,offset:e.offset??2,crossOffset:e.crossOffset,arrowBoundaryOffset:e.arrowBoundaryOffset,shouldFlip:e.shouldFlip}),d=pe({componentClassName:`aje-tooltip`,...e});if(!a.isOpen&&!o)return null;let f=m(c,s,d);return(0,V.jsx)(xe,{children:(0,V.jsxs)(Ie,{overlayRef:t,isExiting:o,transitionDuration:r,placement:u??void 0,...f,style:{...f.style,zIndex:100001},children:[d.children,(0,V.jsx)(M,{...l})]})})}function Ie({overlayRef:e,isExiting:t,transitionDuration:n,placement:r,...i}){let a=Oe(e);return(0,V.jsx)(N,{ref:e,$transitionDuration:n,"data-entering":a||void 0,"data-exiting":t||void 0,"data-placement":r??void 0,...i})}var B,V;function H(){return(H=e((()=>{B=o(),be(),ue(),k(),P(),R(),oe(),d(),x(),fe(),V=s();try{z.displayName=`ToolTip`,z.__docgenInfo={description:"A popup with more information about an element, shown when the element is\nhovered or focused.\n\nPut it in a `ToolTipTrigger` after its target: the trigger connects the two\nand opens the tooltip. Focusable atomic-elements components (`Button`,\n`TextInput`, …) work as targets as they are; wrap anything else in\n`ToolTipTarget`.",displayName:`ToolTip`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Overlays/ToolTip/ToolTip.component.tsx`,methods:[],props:{triggerRef:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Overlays/ToolTip/ToolTip.component.tsx`,name:`ToolTipProps`}],description:`The ref for the element which the tooltip positions itself with respect to.

When used within a TooltipTrigger this is set automatically. It is only required when used standalone.`,name:`triggerRef`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Overlays/ToolTip/ToolTip.component.tsx`,name:`ToolTipProps`},required:!1,tags:{},type:{name:`RefObject<Element | null>`}},placement:{defaultValue:{value:`"top"`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Overlays/ToolTip/ToolTip.component.tsx`,name:`ToolTipProps`}],description:`Placement of the tooltip relative to the target element`,name:`placement`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Overlays/ToolTip/ToolTip.component.tsx`,name:`ToolTipProps`},required:!1,tags:{default:`"top"`},type:{name:`enum`,raw:`"left" | "right" | "bottom" | "top"`,value:[{value:`"left"`},{value:`"right"`},{value:`"bottom"`},{value:`"top"`}]}},transitionDuration:{defaultValue:{value:`300`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Overlays/ToolTip/ToolTip.component.tsx`,name:`ToolTipProps`}],description:`Time in milliseconds for the tooltip to fade in and out. The tooltip
stays mounted until the fade-out finishes.`,name:`transitionDuration`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Overlays/ToolTip/ToolTip.component.tsx`,name:`ToolTipProps`},required:!1,tags:{default:`300`},type:{name:`number`}},className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderClassName<never>`}},style:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`style`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderStyle<never>`}}},tags:{example:`<ToolTipTrigger>
  <Button>Save</Button>
  <ToolTip>Saves your changes</ToolTip>
</ToolTipTrigger>`}}}catch{}})))()}function U(e){let{delay:t=0,closeDelay:n=0,...r}=e,i=je({delay:t,closeDelay:n,...r}),a=(0,Le.useRef)(null),{triggerProps:o,tooltipProps:s}=Fe(e,i,a);return(0,W.jsx)(Te,{values:[[L.Provider,i],[I.Provider,{...s,triggerRef:a}]],children:(0,W.jsx)(re,{...o,ref:a,children:e.children})})}var Le,W;function Re(){return(Re=e((()=>{Le=t(o(),1),O(),j(),h(),we(),R(),W=s();try{U.displayName=`ToolTipTrigger`,U.__docgenInfo={description:"Wraps a target element and a `ToolTip`, and shows the tooltip when the target is hovered or focused.",displayName:`ToolTipTrigger`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Overlays/ToolTip/ToolTipTrigger.component.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`HasClassName`}],description:`Add classes to the root element of the component.
Refer to this for possible values: https://github.com/JedWatson/classnames#readme`,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`HasClassName`},required:!1,tags:{},type:{name:`Argument | Argument[]`}}},tags:{}}}catch{}})))()}function G(e){let{children:t}=e,n=K.Children.only(t),r=(0,K.useRef)(null),{focusableProps:i}=g({},r);return K.cloneElement(n,{...n.props,...i,ref:r})}var K;function ze(){return(ze=e((()=>{K=t(o(),1),h();try{G.displayName=`ToolTipTarget`,G.__docgenInfo={description:"Makes a custom element focusable so it can be the target of a `ToolTipTrigger`.",displayName:`ToolTipTarget`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Overlays/ToolTip/ToolTipTarget.component.tsx`,methods:[],props:{},tags:{}}}catch{}})))()}var q,Be,J,Y,X,Z,Q,$,Ve;function He(){return(He=e((()=>{o(),H(),ze(),Re(),ye(),Ee(),_e(),a(),q=s(),Be={title:`Overlays/ToolTip`,component:z,subcomponents:{ToolTipTrigger:U,ToolTipTarget:G},parameters:{layout:`centered`,cssprops:{tooltip:i}},argTypes:{target:{table:{disable:!0}},triggerRef:{table:{disable:!0}},trigger:{description:"By default, open for both focus and hover. Can be set to only open on focus. Set on `ToolTipTrigger`.",control:`select`,options:[`focus`,null]},delay:{control:`number`,description:"Delay in milliseconds before the tooltip appears. Set on `ToolTipTrigger`.",table:{defaultValue:{summary:`0`}}},closeDelay:{control:`number`,description:"Delay in milliseconds before the tooltip disappears. Set on `ToolTipTrigger`.",table:{defaultValue:{summary:`0`}}},defaultOpen:{control:`boolean`,description:"Whether the tooltip should be open by default. Set on `ToolTipTrigger`."},isDisabled:{control:`boolean`,description:"Whether the tooltip should be disabled. Set on `ToolTipTrigger`."},isOpen:{control:`boolean`,description:"Control the open state of the tooltip manually. Set on `ToolTipTrigger`."},onOpenChange:{action:`onOpenChange`,description:"Callback for when the tooltip open state changes. Set on `ToolTipTrigger`.",table:{category:`Events`}},offset:{control:`number`,description:`The offset of the tooltip from the trigger`,table:{defaultValue:{summary:`2`}}}}},J={render:e=>{let{isOpen:t,defaultOpen:n,delay:r,closeDelay:i,onOpenChange:a,isDisabled:o,trigger:s,target:c,...l}=e;return(0,q.jsxs)(U,{isOpen:t,defaultOpen:n,delay:r,closeDelay:i,isDisabled:o,trigger:s,onOpenChange:a,children:[c,(0,q.jsx)(z,{...l})]})},args:{target:(0,q.jsx)(v,{children:`Hover Me`}),children:`This is the tooltip content`}},Y={render:J.render,args:{...J.args,defaultOpen:!0}},X={...J,args:{...J.args,target:(0,q.jsx)(De,{label:`Label`}),placement:`bottom`}},Z={...J,args:{...J.args,target:(0,q.jsx)(G,{children:(0,q.jsx)(`h1`,{children:`Hover Me`})})}},Q={...J,args:{...J.args,target:(0,q.jsx)(ve,{icon:`info`,size:`large`,variant:`outlined`,isFocusable:!0})}},$={render:({delay:e,closeDelay:t})=>(0,q.jsxs)(`div`,{style:{display:`flex`,gap:`12px`},children:[(0,q.jsxs)(U,{delay:e,closeDelay:t,children:[(0,q.jsx)(v,{children:`Hover me first`}),(0,q.jsx)(z,{children:`I wait for the delay.`})]}),(0,q.jsxs)(U,{delay:e,closeDelay:t,children:[(0,q.jsx)(v,{children:`Then me`}),(0,q.jsx)(z,{children:`I open right away while tooltips are warm.`})]})]}),args:{delay:1e3,closeDelay:500}},Ve=[`Primary`,`DefaultOpen`,`InputTarget`,`WithCustomTarget`,`IconWithTooltip`,`WarmupAndCooldown`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: args => {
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
    return <ToolTipTrigger isOpen={isOpen} defaultOpen={defaultOpen} delay={delay} closeDelay={closeDelay} isDisabled={isDisabled} trigger={trigger} onOpenChange={onOpenChange}>
        {target}
        <ToolTip {...rest} />
      </ToolTipTrigger>;
  },
  args: {
    target: <Button>Hover Me</Button>,
    // @ts-ignore
    children: "This is the tooltip content"
  }
}`,...J.parameters?.docs?.source},description:{story:'Hover or focus the button. A `ToolTipTrigger` takes two children: the\ntarget, then the `ToolTip`. Controls marked "Set on `ToolTipTrigger`" are\nthe trigger\'s props.',...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: Primary.render,
  args: {
    ...Primary.args,
    defaultOpen: true
  }
}`,...Y.parameters?.docs?.source},description:{story:"`defaultOpen` on `ToolTipTrigger` opens the tooltip on the first render.\nAfter that it opens and closes as usual.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  ...Primary,
  args: {
    ...Primary.args,
    target: <TextInput label="Label" />,
    placement: "bottom"
  }
}`,...X.parameters?.docs?.source},description:{story:'Inputs work as targets too: the tooltip opens when the field is hovered or\nfocused. `placement="bottom"` keeps it clear of the label.',...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  ...Primary,
  args: {
    ...Primary.args,
    target: <ToolTipTarget>
        <h1>Hover Me</h1>
      </ToolTipTarget>
  }
}`,...Z.parameters?.docs?.source},description:{story:`To use an element that isn't focusable, like this heading, wrap it in
\`ToolTipTarget\`. It makes the element focusable, so keyboard users can open
the tooltip too.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  ...Primary,
  args: {
    ...Primary.args,
    target: <MaterialIcon icon="info" size="large" variant="outlined" isFocusable />
  }
}`,...Q.parameters?.docs?.source},description:{story:"An icon on its own isn't focusable. Set `isFocusable` on `MaterialIcon` so\nkeyboard users can reach its tooltip.",...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: ({
    delay,
    closeDelay
  }) => <div style={{
    display: "flex",
    gap: "12px"
  }}>
      <ToolTipTrigger delay={delay} closeDelay={closeDelay}>
        <Button>Hover me first</Button>
        <ToolTip>I wait for the delay.</ToolTip>
      </ToolTipTrigger>
      <ToolTipTrigger delay={delay} closeDelay={closeDelay}>
        <Button>Then me</Button>
        <ToolTip>I open right away while tooltips are warm.</ToolTip>
      </ToolTipTrigger>
    </div>,
  args: {
    delay: 1000,
    closeDelay: 500
  }
}`,...$.parameters?.docs?.source},description:{story:'With a `delay`, the first tooltip waits before opening. Once one has\nopened, tooltips are "warmed up": hover another target and its tooltip\nopens immediately. They stay warm until 500ms (or `closeDelay`, if longer)\nafter the last one closes. Here, hover the first button, wait for its\ntooltip, then move to the second.\n\n`delay` and `closeDelay` are 0 by default, so this only applies when you set\na delay. Keyboard focus always opens a tooltip immediately.',...$.parameters?.docs?.description}}}})))()}He();export{Y as DefaultOpen,Q as IconWithTooltip,X as InputTarget,J as Primary,$ as WarmupAndCooldown,Z as WithCustomTarget,Ve as __namedExportsOrder,Be as default};