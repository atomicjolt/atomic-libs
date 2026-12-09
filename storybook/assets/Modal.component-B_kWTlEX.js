import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as n,X as r,Y as i,zt as a}from"./iframe-FIEQ12dw.js";import{i as o,r as s}from"./useObjectRef-NYJCgzac.js";import{i as ee,r as c}from"./utils-DxA2ILL7.js";import{n as l,r as te}from"./useRenderProps-DtBGdfKP.js";import{i as u,r as d}from"./layout-CX9rIFJ_.js";import{a as f,i as p,n as m,o as h,r as ne,t as g}from"./context-Wq_7FxjP.js";import{n as _,t as v}from"./Flex.component-DjRwL3vi.js";import{n as re,r as ie}from"./ariaHideOutside-DfoLI3hP.js";import{a as y,i as ae,n as oe,r as se,t as ce}from"./useOverlayTriggerState-4CqBr-HH.js";import{n as b,r as x,t as le}from"./Modal.context-Cyied38R.js";import{n as S,t as C}from"./useDialog-BF41HKNK.js";import{n as w,t as T}from"./Heading.component-BgI3a_rc.js";import{n as E,t as ue}from"./View.component-DRsbpscw.js";function de(e,t,n){let{overlayProps:r,underlayProps:i}=f({...e,isOpen:t.isOpen,onClose:t.close},n);return ne({isDisabled:!t.isOpen}),se(),(0,D.useEffect)(()=>{if(t.isOpen&&n.current)return re([n.current])},[t.isOpen,n]),{modalProps:s(r),underlayProps:i}}var D;function O(){return(O=e((()=>{ie(),h(),y(),p(),o(),D=a()})))()}var k,A;function j(){return(j=e((()=>{d(),r(),k=i.div`
  border-radius: calc(var(--radius) * 2);
  background-color: var(--background-clr-raised);
  box-shadow: var(--shadow-lg);

  &[data-placement="top"] {
    margin-top: 58px;
  }

  ${u.defaults({$width:`100%`,$maxWidth:`800px`,$p:`5`})};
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
`})))()}function fe(e){let{children:t,isCentered:n,...r}=e;return(0,M.jsx)(ae,{children:(0,M.jsx)(A,{...r,"data-placement":n?`center`:`top`,children:t})})}var M;function N(){return(N=e((()=>{y(),j(),M=n()})))()}function P(e){return(0,F.jsx)(v,{$align:`center`,$gap:`2`,...e})}var F;function I(){return(I=e((()=>{_(),F=n(),P.displayName=`Modal.Header`})))()}function L(e){let t=(0,R.useContext)(b);return(0,z.jsx)(T,{$size:`5`,style:{flexGrow:`1`},...s(t,e)})}var R,z;function B(){return(B=e((()=>{R=a(),o(),w(),x(),z=n(),L.displayName=`Modal.Title`})))()}function V(e){return(0,H.jsx)(ue,{$pt:`4`,$pb:`5`,...e})}var H;function U(){return(U=e((()=>{E(),H=n(),V.displayName=`Modal.Body`})))()}function W(e){return(0,G.jsx)(v,{$align:`center`,$justify:`end`,$gap:`2`,...e})}var G;function K(){return(K=e((()=>{_(),G=n(),W.displayName=`Modal.Footer`})))()}function q(e,t){let{modalRef:n,ensureVisible:r,scrollOptions:i}=e,a=(0,J.useRef)(null);(0,J.useEffect)(()=>(t.isOpen&&r&&(a.current=document.activeElement,n.current?.scrollIntoView(i)),()=>{a.current?.isConnected&&a.current.focus(),a.current=null}),[t.isOpen,r])}var J;function Y(){return(Y=e((()=>{J=a()})))()}function X(e){let t=(0,Z.useRef)(null);[e,t]=ee(le,e,t);let{children:n,centered:r=!1,isCentered:i=r,...a}=e,o=(0,Z.useContext)(g),s=ce(e),c=o??s;return c.isOpen?(0,Q.jsx)(pe,{state:c,isCentered:i,...a,children:n}):null}function pe(e){let{children:t,className:n,style:r,state:i,isCentered:a,isOpen:o,triggerRef:ee,ensureVisible:c,...l}=e,u=(0,Z.useRef)(null),{modalProps:d,underlayProps:f}=de(e,i,u),{dialogProps:p,titleProps:m}=C({id:l.id,"aria-label":l[`aria-label`],"aria-labelledby":l[`aria-labelledby`],"aria-describedby":l[`aria-describedby`]},u);q({ensureVisible:c,modalRef:u,scrollOptions:{behavior:`instant`,block:`end`,inline:`nearest`}},i);let h=te({componentClassName:`aje-modal`,children:t,className:n,style:r});return(0,Q.jsx)(fe,{isCentered:a,...f,children:(0,Q.jsx)(k,{onClick:e=>e.stopPropagation(),ref:u,"data-placement":a?`center`:`top`,...l,...s(d,p),...h,children:(0,Q.jsx)(b.Provider,{value:m,children:typeof t==`function`?t(i.close):t})})})}var Z,Q;function $(){return($=e((()=>{Z=t(a(),1),O(),S(),o(),oe(),c(),l(),m(),x(),j(),N(),I(),B(),U(),K(),Y(),Q=n(),X.Header=P,X.Title=L,X.Body=V,X.Footer=W})))()}export{$ as n,X as t};