import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{J as n,Rt as r,St as i,Y as a,d as o,u as s}from"./iframe-DXHPnTil.js";import{c,i as l,l as u,r as d,s as f}from"./useObjectRef-BKU6Sz5l.js";import{c as p,o as m}from"./focusSafely-Iovxok1S.js";import{i as ee,n as te,r as ne,t as re}from"./utils-Y9KeazpX.js";import{n as h,t as g}from"./filterDOMProps-PICRmxyX.js";import{_ as ie,f as ae,m as oe,n as se,t as ce}from"./usePress-BBciuGv6.js";import{d as le,f as _,l as v,n as y,p as b,t as ue,u as x}from"./useSelectableItem-BK-tT9J4.js";import{a as S,o as C}from"./useRenderProps-95c_LSnC.js";import{n as w,t as T}from"./mixins-BsQlm3PN.js";import{n as E}from"./displayName-0Awchjqj.js";import{a as de,c as D,o as O,s as fe}from"./useFocusable-W_qxoJLs.js";import{n as k,t as pe}from"./useHover-DmjPOl40.js";import{n as A,t as j}from"./useFocusRing-BjWMgwFZ.js";import{a as M,i as me,n as N}from"./Collection-CosBqM1Q.js";import{a as he,c as P,i as F,n as I,o as L,r as R,s as z,t as ge}from"./useCollectionRenderer-CMAlvVmc.js";import{n as _e,t as ve}from"./getItemCount-BFg-wJ2L.js";import{n as B,t as ye}from"./useForwardedRef-CkfE-k3B.js";import{n as be,t as xe}from"./useSelectableList-CTaZpFrL.js";import{n as Se,t as Ce}from"./Provider-BRJ5I-pd.js";import{n as we,t as Te}from"./Divider.component-DiBlSnKl.js";var Ee;function De(){return(De=e((()=>{Ee=class{*[Symbol.iterator](){yield*this.iterable}get size(){return this.keyMap.size}getKeys(){return this.keyMap.keys()}getKeyBefore(e){let t=this.keyMap.get(e);return t?t.prevKey??null:null}getKeyAfter(e){let t=this.keyMap.get(e);return t?t.nextKey??null:null}getFirstKey(){return this.firstKey}getLastKey(){return this.lastKey}getItem(e){return this.keyMap.get(e)??null}at(e){let t=[...this.getKeys()];return this.getItem(t[e])}constructor(e,{expandedKeys:t}={}){this.keyMap=new Map,this.firstKey=null,this.lastKey=null,this.iterable=e,t||=new Set;let n=e=>{if(this.keyMap.set(e.key,e),e.childNodes&&(e.type===`section`||t.has(e.key)))for(let t of e.childNodes)n(t)};for(let t of e)n(t);let r=null,i=0;for(let[e,t]of this.keyMap)r?(r.nextKey=e,t.prevKey=r.key):(this.firstKey=e,t.prevKey=void 0),t.type===`item`&&(t.index=i++),r=t,r.nextKey=void 0;this.lastKey=r?.key??null}}})))()}function Oe(e){let{onExpandedChange:t}=e,[n,r]=s(e.expandedKeys?new Set(e.expandedKeys):void 0,e.defaultExpandedKeys?new Set(e.defaultExpandedKeys):new Set,t),i=he(e),a=(0,V.useMemo)(()=>e.disabledKeys?new Set(e.disabledKeys):new Set,[e.disabledKeys]),o=z(e,(0,V.useCallback)(e=>new Ee(e,{expandedKeys:n}),[n]),null);return(0,V.useEffect)(()=>{i.focusedKey!=null&&!o.getItem(i.focusedKey)&&i.setFocusedKey(null)},[o,i.focusedKey]),{collection:o,expandedKeys:n,disabledKeys:a,toggleKey:e=>{r(ke(n,e))},setExpandedKeys:r,selectionManager:new R(o,i)}}function ke(e,t){let n=new Set(e);return n.has(t)?n.delete(t):n.add(t),n}var V;function Ae(){return(Ae=e((()=>{De(),L(),F(),V=r(),P(),o()})))()}var H;function U(){return(U=e((()=>{H=new WeakMap})))()}function je(e,t,n){let{shouldFocusWrap:r=!0,onKeyDown:i,onKeyUp:a,...o}=e;!e[`aria-label`]&&!e[`aria-labelledby`]&&console.warn(`An aria-label or aria-labelledby prop is required for accessibility.`);let s=g(e,{labelable:!0}),{listProps:c}=xe({...o,ref:n,selectionManager:t.selectionManager,collection:t.collection,disabledKeys:t.disabledKeys,shouldFocusWrap:r,linkBehavior:`override`});return H.set(t,{onClose:e.onClose,onAction:e.onAction,shouldUseVirtualFocus:e.shouldUseVirtualFocus}),{menuProps:d(s,{onKeyDown:i,onKeyUp:a},{role:`menu`,...c,onKeyDown:t=>{var n;t.key===`Escape`&&!e.shouldUseVirtualFocus||(n=c.onKeyDown)==null||n.call(c,t)}})}}function Me(){return(Me=e((()=>{U(),h(),l(),be()})))()}function Ne(e,t,n){let{id:r,key:i,closeOnSelect:a,isVirtualized:o,"aria-haspopup":s,onPressStart:c,onPressUp:l,onPress:u,onPressChange:p,onPressEnd:ee,onHoverStart:te,onHoverChange:ne,onHoverEnd:re,onKeyDown:h,onKeyUp:ie,onFocus:se,onFocusChange:le,onBlur:_,selectionManager:v=t.selectionManager}=e,y=!!s,b=y&&e[`aria-expanded`]===`true`,x=e.isDisabled??v.isDisabled(i),S=e.isSelected??v.isSelected(i),C=H.get(t),w=t.collection.getItem(i),T=e.onClose||C.onClose,E=oe(),D=t=>{y||(w!=null&&w.props?.onAction?w.props.onAction():e.onAction&&e.onAction(i),C.onAction&&(0,C.onAction)(i),t.target instanceof HTMLAnchorElement&&w&&E.open(t.target,t,w.props.href,w.props.routerOptions))},O=`menuitem`;y||(v.selectionMode===`single`?O=`menuitemradio`:v.selectionMode===`multiple`&&(O=`menuitemcheckbox`));let k=f(),A=f(),j=f(),M={id:r,"aria-disabled":x||void 0,role:O,"aria-label":e[`aria-label`],"aria-labelledby":k,"aria-describedby":[A,j].filter(Boolean).join(` `)||void 0,"aria-controls":e[`aria-controls`],"aria-haspopup":s,"aria-expanded":e[`aria-expanded`]};v.selectionMode!==`none`&&!y&&(M[`aria-checked`]=S),o&&(M[`aria-posinset`]=w?.index,M[`aria-setsize`]=ve(t.collection));let me=e=>{e.pointerType===`keyboard`&&D(e),c?.(e)},N=()=>{!y&&T&&(a??(v.selectionMode!==`multiple`||v.isLink(i)))&&T()},he=e=>{e.pointerType===`mouse`&&(D(e),N()),l?.(e)},P=e=>{e.pointerType!==`keyboard`&&e.pointerType!==`mouse`&&(D(e),N()),u?.(e)},{itemProps:F,isFocused:I}=ue({id:r,selectionManager:v,key:i,ref:n,shouldSelectOnPressUp:!0,allowsDifferentPressOrigin:!0,linkBehavior:`none`,shouldUseVirtualFocus:C.shouldUseVirtualFocus}),{pressProps:L,isPressed:R}=ce({onPressStart:me,onPress:P,onPressUp:he,onPressChange:p,onPressEnd:ee,isDisabled:x}),{hoverProps:z}=pe({isDisabled:x,onHoverStart(e){!m()&&!(b&&s)&&(v.setFocused(!0),v.setFocusedKey(i)),te?.(e)},onHoverChange:ne,onHoverEnd:re}),{keyboardProps:ge}=de({onKeyDown:e=>{if(e.repeat)e.continuePropagation();else switch(e.key){case` `:!x&&v.selectionMode===`none`&&!y&&a!==!1&&T&&T();break;case`Enter`:!x&&a!==!1&&!y&&T&&T();break;default:y||e.continuePropagation(),h?.(e)}},onKeyUp:ie}),{focusProps:_e}=fe({onBlur:_,onFocus:se,onFocusChange:le}),B=g(w?.props);delete B.id;let ye=ae(w?.props);return{menuItemProps:{...M,...d(B,ye,y?{onFocus:F.onFocus,"data-collection":F[`data-collection`],"data-key":F[`data-key`]}:F,L,z,ge,_e,C.shouldUseVirtualFocus||y?{onMouseDown:e=>e.preventDefault()}:void 0),tabIndex:F.tabIndex!=null&&b&&!C.shouldUseVirtualFocus?-1:F.tabIndex},labelProps:{id:k},descriptionProps:{id:A},keyboardShortcutProps:{id:j},isFocused:I,isFocusVisible:I&&v.isFocused&&m()&&!b,isSelected:S,isPressed:R,isDisabled:x}}function Pe(){return(Pe=e((()=>{U(),ie(),u(),h(),l(),_e(),se(),k(),p(),O(),D(),y()})))()}function Fe(e){let{heading:t,"aria-label":n}=e,r=c();return{itemProps:{role:`presentation`},headingProps:t?{id:r,role:`presentation`}:{},groupProps:{role:`group`,"aria-label":n,"aria-labelledby":t?r:void 0}}}function Ie(){return(Ie=e((()=>{u()})))()}var Le,W,G;function K(){return(K=e((()=>{Le=t(r(),1),te(),W=re(),G=Le.createContext(null)})))()}var Re,ze,Be,Ve;function He(){return(He=e((()=>{a(),T(),Re=n.ul`
  list-style: none;
  margin: 0;
  background-color: var(--menu-bg-clr);
  padding: 8px 0;
  min-width: var(--trigger-width, auto);

  &:focus {
    outline: none;
  }
`,ze=n.ul`
  list-style: none;
  padding: 0px;
`,Be=n.span`
  ${w.Bold}
  display: block;
  padding: 8px 24px 4px 16px;
  color: var(--text-clr-secondary);
  font-size: 1.2rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  line-height: 1;
`,Ve=n.li`
  ${w.Regular}
  position: relative;
  display: flex;
  align-items: center;
  border: none;
  width: 100%;
  gap: 12px;
  padding: 6px 24px 6px 16px;
  min-height: var(--menu-item-height);
  line-height: 1;
  color: var(--menu-item-text-clr, inherit);
  font-size: 1.6rem;
  white-space: nowrap;
  background-color: var(--menu-item-bg-clr);
  text-decoration: none;

  --menu-item-icon-clr: var(--icon-clr-secondary);
  i {
    font-size: 2rem;
    color: var(--menu-item-icon-clr);
  }

  &:hover {
    --menu-item-bg-clr: var(--background-clr-hover);
    cursor: pointer;
  }
  &:active,
  &:focus-visible {
    --menu-item-bg-clr: var(--background-clr-subtle-hover);
    outline: none;
  }
  &.is-focused {
    --menu-item-bg-clr: var(--accent-clr-fill);
    --menu-item-text-clr: var(--text-clr-on-accent);
    --menu-item-icon-clr: var(--text-clr-on-accent);
    --menu-item-selected-clr: var(--text-clr-on-accent);
  }

  &[aria-disabled] {
    cursor: not-allowed;
    opacity: 0.5;

    &:hover {
      background: none;
    }
  }
`})))()}function Ue(e){let{menuRef:t,className:n,style:r,collection:i}=e,a={...e,children:void 0},o=Oe({...a,collection:i}),s=B(t),{menuProps:c}=je(a,o,s),{focusProps:l,isFocused:u,isFocusVisible:f}=A({within:!0}),{CollectionRenderer:p}=I(),m=C({componentClassName:`aje-menu`,className:n,style:r,values:{isFocused:u,isFocusVisible:f}});return(0,J.jsx)(Re,{ref:s,...d(c,l),...g(e),...m,children:(0,J.jsx)(Ce,{values:[[G.Provider,o],[me.Provider,{render:We}],[N.Provider,{render:Z}]],children:(0,J.jsx)(p,{collection:e.collection})})})}function We(e,t,n){let r=(0,q.useContext)(G),{CollectionBranchRenderer:i}=I(),{itemProps:a,headingProps:o,groupProps:s}=Fe({heading:e.title,"aria-label":n[`aria-label`]}),c=C({componentClassName:`aje-menu__section`,...e,children:e.title});return(0,J.jsxs)(J.Fragment,{children:[n.key!==r.collection.getFirstKey()&&(0,J.jsx)(Te,{as:`li`}),(0,J.jsxs)(`li`,{...a,...c,ref:t,children:[c.children&&(0,J.jsx)(Be,{...o,children:c.children}),(0,J.jsx)(ze,{...s,children:(0,J.jsx)(i,{collection:r.collection,parent:n})})]})]})}var q,J,Y,X,Z,Q;function $(){return($=e((()=>{q=t(r(),1),Ae(),Me(),Pe(),Ie(),h(),l(),b(),we(),ye(),Se(),ge(),S(),j(),ne(),M(),K(),He(),J=i(),Y=(0,q.forwardRef)(function(e,t){return[e,t]=ee(W,e,t),(0,J.jsx)(x,{content:(0,J.jsx)(_,{...e}),children:n=>n.size>0&&(0,J.jsx)(Ue,{...e,collection:n,menuRef:t})})}),E(Y,`Menu`),X=le(`section`,We),E(X,`Menu.Section`),Y.Section=X,Z=(e,t,n)=>{let r=(0,q.useContext)(G),i=B(t),{menuItemProps:a,isSelected:o}=Ne({key:n.key,"aria-label":e[`aria-label`]},r,i),{focusProps:s,isFocused:c,isFocusVisible:l}=A(),u=C({componentClassName:`aje-menu__item`,...e,children:n.rendered,values:{isSelected:o,isFocused:c,isFocusVisible:l}});return(0,J.jsx)(Ve,{...d(a,s),...u,as:e.href?`a`:`li`,ref:i,children:u.children})},Q=v(`item`,Z),E(Q,`Menu.Item`),Y.Item=Q})))()}export{K as i,$ as n,W as r,Y as t};