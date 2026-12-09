import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as n,X as r,Y as i,zt as a}from"./iframe-okUocIUP.js";import{i as o,r as s}from"./useObjectRef-COp8M_T1.js";import{i as ee,r as c}from"./utils-BigGVMgi.js";import{n as te,r as ne}from"./useRenderProps-0glOG9fM.js";import{i as l,r as re}from"./layout-CX9rIFJ_.js";import{a as ie,i as u,n as d,o as f,r as p,t as m}from"./context-nmvdoW32.js";import{n as h,t as g}from"./Flex.component-2bqUr-Fe.js";import{n as _,r as ae}from"./ariaHideOutside-DfoLI3hP.js";import{a as v,i as oe,n as se,r as ce,t as le}from"./useOverlayTriggerState-Cxs-RKIh.js";import{n as y,r as b,t as x}from"./Modal.context-BaSGoeq2.js";import{n as S,t as C}from"./useDialog-BQBmoeFm.js";import{n as w,t as T}from"./Heading.component-mpRkYNvI.js";import{n as E,t as ue}from"./View.component-ChvTjRNh.js";function de(e,t,n){let{overlayProps:r,underlayProps:i}=ie({...e,isOpen:t.isOpen,onClose:t.close},n);return p({isDisabled:!t.isOpen}),ce(),(0,D.useEffect)(()=>{if(t.isOpen&&n.current)return _([n.current])},[t.isOpen,n]),{modalProps:s(r),underlayProps:i}}var D;function O(){return(O=e((()=>{ae(),f(),v(),u(),o(),D=a()})))()}var k,A;function j(){return(j=e((()=>{re(),r(),k=i.div`
  border-radius: calc(var(--radius) * 2);
  background-color: var(--background-clr-raised);
  box-shadow: var(--shadow-lg);

  &[data-placement="top"] {
    margin-top: 58px;
  }

  ${l.defaults({$width:`100%`,$maxWidth:`800px`,$p:`5`})};
`,A=i.div`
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
`})))()}function M(e){let{children:t,isCentered:n,...r}=e;return(0,N.jsx)(oe,{children:(0,N.jsx)(A,{...r,"data-placement":n?`center`:`top`,children:t})})}var N;function P(){return(P=e((()=>{v(),j(),N=n()})))()}function F(e){return(0,I.jsx)(g,{$align:`center`,$gap:`2`,...e})}var I;function L(){return(L=e((()=>{h(),I=n(),F.displayName=`Modal.Header`})))()}function R(e){let t=(0,z.useContext)(y);return(0,B.jsx)(T,{$size:`5`,style:{flexGrow:`1`},...s(t,e)})}var z,B;function V(){return(V=e((()=>{z=a(),o(),w(),b(),B=n(),R.displayName=`Modal.Title`})))()}function H(e){return(0,U.jsx)(ue,{$pt:`4`,$pb:`5`,...e})}var U;function W(){return(W=e((()=>{E(),U=n(),H.displayName=`Modal.Body`})))()}function G(e){return(0,K.jsx)(g,{$align:`center`,$justify:`end`,$gap:`2`,...e})}var K;function q(){return(q=e((()=>{h(),K=n(),G.displayName=`Modal.Footer`})))()}function fe(e,t){let{modalRef:n,ensureVisible:r,scrollOptions:i}=e,a=(0,J.useRef)(null);(0,J.useEffect)(()=>(t.isOpen&&r&&(a.current=document.activeElement,n.current?.scrollIntoView(i)),()=>{a.current?.isConnected&&a.current.focus(),a.current=null}),[t.isOpen,r])}var J;function Y(){return(Y=e((()=>{J=a()})))()}function X(e){let t=(0,Z.useRef)(null);[e,t]=ee(x,e,t);let{children:n,centered:r=!1,isCentered:i=r,...a}=e,o=(0,Z.useContext)(m),s=le(e),c=o??s;return c.isOpen?(0,Q.jsx)(pe,{state:c,isCentered:i,...a,children:n}):null}function pe(e){let{children:t,className:n,style:r,state:i,isCentered:a,isOpen:o,triggerRef:ee,ensureVisible:c,defaultOpen:te,onOpenChange:l,isDismissable:re,isKeyboardDismissDisabled:ie,...u}=e,d=(0,Z.useRef)(null),{modalProps:f,underlayProps:p}=de(e,i,d),{dialogProps:m,titleProps:h}=C({id:u.id,"aria-label":u[`aria-label`],"aria-labelledby":u[`aria-labelledby`],"aria-describedby":u[`aria-describedby`]},d);fe({ensureVisible:c,modalRef:d,scrollOptions:{behavior:`instant`,block:`end`,inline:`nearest`}},i);let g=ne({componentClassName:`aje-modal`,children:t,className:n,style:r});return(0,Q.jsx)(M,{isCentered:a,...p,children:(0,Q.jsx)(k,{onClick:e=>e.stopPropagation(),ref:d,"data-placement":a?`center`:`top`,...u,...s(f,m),...g,children:(0,Q.jsx)(y.Provider,{value:h,children:typeof t==`function`?t(i.close):t})})})}var Z,Q;function $(){return($=e((()=>{Z=t(a(),1),O(),S(),o(),se(),c(),te(),d(),b(),j(),P(),L(),V(),W(),q(),Y(),Q=n(),X.Header=F,X.Title=R,X.Body=H,X.Footer=G})))()}export{$ as n,X as t};