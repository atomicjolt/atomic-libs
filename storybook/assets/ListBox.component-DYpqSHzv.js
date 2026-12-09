import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as n,X as r,Y as i,zt as a}from"./iframe-okUocIUP.js";import{a as o,c as s,i as c,l,r as u,s as d}from"./useObjectRef-COp8M_T1.js";import{D as f,M as p,T as m,c as h,o as g}from"./focusSafely-UjRC19Bn.js";import{i as _,n as v,r as y,t as b}from"./utils-BigGVMgi.js";import{n as x,t as S}from"./filterDOMProps-PICRmxyX.js";import{_ as C,f as ee}from"./usePress-c4-rNnL1.js";import{f as w,n as T,p as E,t as te,u as D}from"./useSelectableItem-CVzvSXwa.js";import{n as O,r as k}from"./useRenderProps-0glOG9fM.js";import{n as A,t as j}from"./mixins-BFRkMRSx.js";import{n as ne,t as re}from"./useFocusWithin-DmmOlzOc.js";import{n as ie,t as ae}from"./useHover-DtUjI-YO.js";import{n as oe,t as se}from"./useFocusRing-CjZLWbwo.js";import{n as ce,t as le}from"./useLabel-BTpRdB6o.js";import{a as ue,i as de,n as fe}from"./Collection-BKq7I9QH.js";import{n as M,t as pe}from"./useCollectionRenderer-iL0oOt_v.js";import{n as me,t as he}from"./getItemCount-CT1CzZEw.js";import{n as ge,t as _e}from"./useListState-x4MPkcJs.js";import{n as ve,t as ye}from"./useForwardedRef-n_omG4vc.js";import{n as be,t as N}from"./useSelectableList-BXwclUY_.js";import{n as xe,t as Se}from"./Label.component-o6HjDE1v.js";import{n as Ce,t as we}from"./Provider-Divd6Ebu.js";import{n as Te,t as Ee}from"./Divider.component-CxR_Z03s.js";function De(e){return typeof e==`string`?e.replace(/\s*/g,``):``+e}function P(e,t){let n=F.get(e);if(!n)throw Error(`Unknown list`);return`${n.id}-option-${De(t)}`}var F;function I(){return(I=e((()=>{F=new WeakMap})))()}function Oe(e,t,n){let r=S(e,{labelable:!0}),i=e.selectionBehavior||`toggle`,a=e.linkBehavior||(i===`replace`?`action`:`override`);i===`toggle`&&a===`action`&&(a=`override`);let{listProps:o}=N({...e,ref:n,selectionManager:t.selectionManager,collection:t.collection,disabledKeys:t.disabledKeys,linkBehavior:a}),{focusWithinProps:c}=re({onFocusWithin:e.onFocus,onBlurWithin:e.onBlur,onFocusWithinChange:e.onFocusChange}),l=s(e.id);F.set(t,{id:l,shouldUseVirtualFocus:e.shouldUseVirtualFocus,shouldSelectOnPressUp:e.shouldSelectOnPressUp,shouldFocusOnHover:e.shouldFocusOnHover,isVirtualized:e.isVirtualized,onAction:e.onAction,linkBehavior:a});let{labelProps:d,fieldProps:f}=le({...e,id:l,labelElementType:`span`});return{labelProps:d,listBoxProps:u(r,c,t.selectionManager.selectionMode===`multiple`?{"aria-multiselectable":`true`}:{},{role:`listbox`,...u(f,o)})}}function L(){return(L=e((()=>{I(),x(),l(),c(),ne(),ce(),be()})))()}function ke(e,t,n){let{key:r}=e,i=F.get(t),a=e.isDisabled??t.selectionManager.isDisabled(r),s=e.isSelected??t.selectionManager.isSelected(r),c=e.shouldSelectOnPressUp??i?.shouldSelectOnPressUp,l=e.shouldFocusOnHover??i?.shouldFocusOnHover,p=e.shouldUseVirtualFocus??i?.shouldUseVirtualFocus,h=e.isVirtualized??i?.isVirtualized,_=d(),v=d(),y={role:`option`,"aria-disabled":a||void 0,"aria-selected":t.selectionManager.selectionMode===`none`?void 0:s};f()&&m()||(y[`aria-label`]=e[`aria-label`],y[`aria-labelledby`]=_,y[`aria-describedby`]=v);let b=t.collection.getItem(r);if(h){let e=Number(b?.index);y[`aria-posinset`]=Number.isNaN(e)?void 0:e+1,y[`aria-setsize`]=he(t.collection)}let x=i?.onAction?()=>i?.onAction?.call(i,r):void 0,C=P(t,r),{itemProps:w,isPressed:T,isFocused:E,hasAction:D,allowsSelection:O}=te({selectionManager:t.selectionManager,key:r,ref:n,shouldSelectOnPressUp:c,allowsDifferentPressOrigin:c&&l,isVirtualized:h,shouldUseVirtualFocus:p,isDisabled:a,onAction:x||b!=null&&b.props?.onAction?o(b?.props?.onAction,x):void 0,linkBehavior:i?.linkBehavior,id:C}),{hoverProps:k}=ae({isDisabled:a||!l,onHoverStart(){g()||(t.selectionManager.setFocused(!0),t.selectionManager.setFocusedKey(r))}}),A=S(b?.props);delete A.id;let j=ee(b?.props);return{optionProps:{...y,...u(A,w,k,j),id:C},labelProps:{id:_},descriptionProps:{id:v},isFocused:E,isFocusVisible:E&&t.selectionManager.isFocused&&g(),isSelected:s,isDisabled:a,isPressed:T,allowsSelection:O,hasAction:D}}function R(){return(R=e((()=>{I(),l(),p(),x(),C(),c(),me(),ie(),h(),T()})))()}function Ae(e){let{heading:t,"aria-label":n}=e,r=s();return{itemProps:{role:`presentation`},headingProps:t?{id:r,role:`presentation`}:{},groupProps:{role:`group`,"aria-label":n,"aria-labelledby":t?r:void 0}}}function z(){return(z=e((()=>{l()})))()}var B,V,H,U;function W(){return(W=e((()=>{r(),j(),B=i.ul`
  list-style: none;
  background-color: var(--listbox-bg-clr);
  padding: 8px 0;
  margin: 0;
  min-width: var(--trigger-width, auto);

  &:focus {
    outline: none;
  }
`,V=i.ul`
  list-style: none;
  padding: 0px;
`,H=i.span`
  ${A.Regular}
  color: var(--text-clr-secondary);
  line-height: 1;
  padding: 6px 24px 6px 16px;
  font-size: 1.2rem;
  text-transform: uppercase;
`,U=i.li`
  ${A.Regular}
  ${A.FocusVisible()}
  text-decoration: none;
  position: relative;
  display: flex;
  align-items: center;
  border: none;
  width: 100%;
  gap: 12px;
  padding: 6px 24px 6px 16px;
  min-height: var(--listbox-item-height);
  line-height: 1;
  font-size: var(--listbox-font-size);
  white-space: nowrap;
  margin: 2px 0px;
  background-color: var(--listbox-bg-clr);
  color: var(--listbox-text-clr, inherit);

  --listbox-icon-clr: var(--text-clr);
  --outline: 1px solid var(--listbox-text-clr);

  i {
    font-size: 2rem;
    color: var(--listbox-icon-clr);
  }

  &:hover {
    --listbox-bg-clr: var(--background-clr-hover);
    cursor: pointer;
  }

  &[data-focus-visible="true"] {
    --listbox-bg-clr: var(--background-clr-subtle);
  }

  &[aria-selected="true"] {
    --listbox-icon-clr: var(--text-clr-on-accent);
    --listbox-bg-clr: var(--accent-clr-fill);
    color: var(--text-clr-on-accent);
  }

  &[aria-selected="true"][data-focus-visible="true"],
  &:hover[aria-selected="true"] {
    --listbox-bg-clr: var(--accent-clr-fill-hover);
    color: var(--text-clr-on-accent);
  }

  &[aria-disabled] {
    color: var(--text-clr-disabled);
  }
`})))()}var G,K,q;function J(){return(J=e((()=>{G=a(),v(),K=(0,G.createContext)(null),q=b()})))()}function je(e){let t=_e(e);return(0,Z.jsx)(Y,{...e,state:t})}function Y(e){let{state:t,className:n,size:r=`medium`,listBoxRef:i}=e,{listBoxProps:a,labelProps:o}=Oe(e,t,i),{CollectionRenderer:s}=M(),c=k({componentClassName:`aje-listbox`,className:n,size:r});return(0,Z.jsxs)(Z.Fragment,{children:[e.label&&(0,Z.jsx)(Se,{...o,children:e.label}),(0,Z.jsx)(B,{...a,...c,ref:i,children:(0,Z.jsx)(we,{values:[[fe.Provider,{render:Ne}],[de.Provider,{render:Me}],[K.Provider,t]],children:(0,Z.jsx)(s,{collection:t.collection})})})]})}function Me(e,t,n){let r=(0,X.useContext)(K),{itemProps:i,headingProps:a,groupProps:o}=Ae({heading:n.rendered,"aria-label":n[`aria-label`]}),s=k({componentClassName:`aje-listbox__section`,...e,children:e.title}),{CollectionBranchRenderer:c}=M();return(0,Z.jsxs)(Z.Fragment,{children:[n.key!==r.collection.getFirstKey()&&(0,Z.jsx)(Ee,{as:`li`}),(0,Z.jsxs)(`li`,{...i,ref:t,children:[s.children&&(0,Z.jsx)(H,{...a,children:s.children}),(0,Z.jsx)(V,{...o,...s,children:(0,Z.jsx)(c,{collection:r.collection,parent:n})})]})]})}function Ne(e,t,n){let r=(0,X.useContext)(K),i=ve(t),{optionProps:a,isSelected:o}=ke({key:n.key},r,i),{focusProps:s,isFocused:c,isFocusVisible:l}=oe(),d=k({componentClassName:`aje-listbox__item`,...e,children:n.rendered,values:{isSelected:o,isFocused:c,isFocusVisible:l},selectors:{"data-selected":o}});return(0,Z.jsx)(U,{...u(a,s),...d,as:e.href?`a`:`li`,ref:i,children:d.children})}var X,Z,Q;function $(){return($=e((()=>{X=t(a(),1),ge(),L(),z(),R(),c(),E(),O(),se(),ye(),pe(),xe(),Te(),Ce(),ue(),y(),W(),J(),Z=n(),Q=(0,X.forwardRef)(function(e,t){let n=(0,X.useContext)(K);return[e,t]=_(q,e,t),n?(0,Z.jsx)(Y,{...e,state:n,listBoxRef:t}):(0,Z.jsx)(D,{content:(0,Z.jsx)(w,{...e}),children:n=>(0,Z.jsx)(je,{...e,collection:n,listBoxRef:t})})}),Q.displayName=`ListBox`})))()}export{J as a,I as c,K as i,$ as n,F as o,q as r,P as s,Q as t};