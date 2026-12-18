import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{J as n,Rt as r,St as i,Y as a}from"./iframe-CAYbBX0I.js";import{i as o,r as s}from"./useObjectRef-BC18s5Xa.js";import{i as ee,r as c}from"./utils-D3dqv7b6.js";import{a as te,o as ne}from"./useRenderProps-D3ceo-0i.js";import{i as l,r as re}from"./layout-CX9rIFJ_.js";import{a as ie,i as u,n as d,o as f,r as p,t as m}from"./context-Dvoj2axW.js";import{n as h,t as g}from"./Flex.component-COhdFABI.js";import{a as ae,i as _,n as v,r as y,t as oe}from"./Overlay-Dv3GQVBL.js";import{n as se,r as ce}from"./ariaHideOutside-DfoLI3hP.js";import{n as le,t as b}from"./View.component-DcJlvGou.js";import{n as x,r as S,t as C}from"./Modal.context-C6p_MCiT.js";import{n as w,t as T}from"./useDialog-bl2AqTQz.js";import{n as E,t as ue}from"./Heading.component-BkM9A3ju.js";function de(e,t,n){let{overlayProps:r,underlayProps:i}=ie({...e,isOpen:t.isOpen,onClose:t.close},n);return p({isDisabled:!t.isOpen}),oe(),(0,D.useEffect)(()=>{if(t.isOpen&&n.current)return se([n.current])},[t.isOpen,n]),{modalProps:s(r),underlayProps:i}}var D;function O(){return(O=e((()=>{ce(),f(),y(),u(),o(),D=r()})))()}var k,A;function j(){return(j=e((()=>{re(),a(),k=n.div`
  border-radius: calc(var(--radius) * 2);
  background-color: var(--background-clr-raised);
  box-shadow: var(--shadow-lg);

  &[data-placement="top"] {
    margin-top: 58px;
  }

  ${l.defaults({$width:`100%`,$maxWidth:`800px`,$p:`5`})};
`,A=n.div`
  position: fixed;
  min-height: 300px;
  inset: 0;
  background-color: var(--backdrop-clr);
  overflow: auto;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  z-index: 1000;

  &[data-placement="center"] {
    display: grid;
    place-items: center;
    justify-content: initial;
  }
`})))()}function M(e){let{children:t,isCentered:n,...r}=e;return(0,N.jsx)(v,{children:(0,N.jsx)(A,{...r,"data-placement":n?`center`:`top`,children:t})})}var N;function P(){return(P=e((()=>{y(),j(),N=i()})))()}function F(e){return(0,I.jsx)(g,{$align:`center`,$gap:`2`,...e})}var I;function L(){return(L=e((()=>{h(),I=i(),F.displayName=`Modal.Header`})))()}function R(e){let t=(0,z.useContext)(x);return(0,B.jsx)(ue,{$size:`5`,style:{flexGrow:`1`},...s(t,e)})}var z,B;function V(){return(V=e((()=>{z=r(),o(),E(),S(),B=i(),R.displayName=`Modal.Title`})))()}function H(e){return(0,U.jsx)(b,{$pt:`4`,$pb:`5`,...e})}var U;function W(){return(W=e((()=>{le(),U=i(),H.displayName=`Modal.Body`})))()}function G(e){return(0,K.jsx)(g,{$align:`center`,$justify:`end`,$gap:`2`,...e})}var K;function q(){return(q=e((()=>{h(),K=i(),G.displayName=`Modal.Footer`})))()}function fe(e,t){let{modalRef:n,ensureVisible:r,scrollOptions:i}=e,a=(0,J.useRef)(null);(0,J.useEffect)(()=>(t.isOpen&&r&&(a.current=document.activeElement,n.current?.scrollIntoView(i)),()=>{a.current?.isConnected&&a.current.focus(),a.current=null}),[t.isOpen,r])}var J;function Y(){return(Y=e((()=>{J=r()})))()}function X(e){let t=(0,Z.useRef)(null);[e,t]=ee(C,e,t);let{children:n,centered:r=!1,isCentered:i=r,...a}=e,o=(0,Z.useContext)(m),s=_(e),c=o??s;return c.isOpen?(0,Q.jsx)(pe,{state:c,isCentered:i,...a,children:n}):null}function pe(e){let{children:t,className:n,style:r,state:i,isCentered:a,isOpen:o,triggerRef:ee,ensureVisible:c,defaultOpen:te,onOpenChange:l,isDismissable:re,isKeyboardDismissDisabled:ie,...u}=e,d=(0,Z.useRef)(null),{modalProps:f,underlayProps:p}=de(e,i,d),{dialogProps:m,titleProps:h}=T({id:u.id,"aria-label":u[`aria-label`],"aria-labelledby":u[`aria-labelledby`],"aria-describedby":u[`aria-describedby`]},d);fe({ensureVisible:c,modalRef:d,scrollOptions:{behavior:`instant`,block:`end`,inline:`nearest`}},i);let g=ne({componentClassName:`aje-modal`,children:t,className:n,style:r});return(0,Q.jsx)(M,{isCentered:a,...p,children:(0,Q.jsx)(k,{onClick:e=>e.stopPropagation(),ref:d,"data-placement":a?`center`:`top`,...u,...s(f,m),...g,children:(0,Q.jsx)(x.Provider,{value:h,children:typeof t==`function`?t(i.close):t})})})}var Z,Q;function $(){return($=e((()=>{Z=t(r(),1),O(),w(),o(),ae(),c(),te(),d(),S(),j(),P(),L(),V(),W(),q(),Y(),Q=i(),X.Header=F,X.Title=R,X.Body=H,X.Footer=G})))()}export{$ as n,X as t};