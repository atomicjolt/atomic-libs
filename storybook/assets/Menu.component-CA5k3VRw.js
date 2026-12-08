import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as n,X as r,Y as i,d as a,u as o,zt as s}from"./iframe-ByPTNf3W.js";import{c,i as l,l as u,r as d,s as f}from"./useObjectRef-BWqxJfWJ.js";import{c as ee,o as te}from"./focusSafely-Cnl-pfKx.js";import{i as p,n as ne,r as re,t as ie}from"./utils-BZ-2-3Hv.js";import{n as m,t as h}from"./filterDOMProps-PICRmxyX.js";import{_ as ae,f as oe,m as se,n as ce,t as le}from"./usePress-D_fg5ASv.js";import{d as ue,f as de,l as g,n as _,p as v,t as fe,u as y}from"./useSelectableItem-DZnFvo-7.js";import{t as b}from"./classnames-ByQ139WD.js";import{n as x,r as S}from"./useRenderProps-BrVrUkVP.js";import{n as C,t as w}from"./mixins-BVFhmLJG.js";import{n as T}from"./displayName-0Awchjqj.js";import{a as pe,c as E,o as D,s as me}from"./useFocusable-DckABfOx.js";import{n as O,t as he}from"./useHover-B9q1tvgY.js";import{n as k,t as A}from"./useFocusRing-BGl1shVP.js";import{a as ge,i as j,n as M}from"./Collection-CfjOUhp9.js";import{a as N,c as P,i as F,n as I,o as L,r as R,s as _e,t as ve}from"./useCollectionRenderer-fsQ2sIbl.js";import{n as z,t as ye}from"./getItemCount-ChGN5eXr.js";import{n as B,t as be}from"./useForwardedRef-DK188Xzw.js";import{n as xe,t as Se}from"./useSelectableList-_DPrHqFL.js";import{n as Ce,t as we}from"./Provider-BnojCZvb.js";import{n as Te,t as Ee}from"./Divider.component-CFsUnsL9.js";var De;function V(){return(V=e((()=>{De=class{*[Symbol.iterator](){yield*this.iterable}get size(){return this.keyMap.size}getKeys(){return this.keyMap.keys()}getKeyBefore(e){let t=this.keyMap.get(e);return t?t.prevKey??null:null}getKeyAfter(e){let t=this.keyMap.get(e);return t?t.nextKey??null:null}getFirstKey(){return this.firstKey}getLastKey(){return this.lastKey}getItem(e){return this.keyMap.get(e)??null}at(e){let t=[...this.getKeys()];return this.getItem(t[e])}constructor(e,{expandedKeys:t}={}){this.keyMap=new Map,this.firstKey=null,this.lastKey=null,this.iterable=e,t||=new Set;let n=e=>{if(this.keyMap.set(e.key,e),e.childNodes&&(e.type===`section`||t.has(e.key)))for(let t of e.childNodes)n(t)};for(let t of e)n(t);let r=null,i=0;for(let[e,t]of this.keyMap)r?(r.nextKey=e,t.prevKey=r.key):(this.firstKey=e,t.prevKey=void 0),t.type===`item`&&(t.index=i++),r=t,r.nextKey=void 0;this.lastKey=r?.key??null}}})))()}function Oe(e){let{onExpandedChange:t}=e,[n,r]=o(e.expandedKeys?new Set(e.expandedKeys):void 0,e.defaultExpandedKeys?new Set(e.defaultExpandedKeys):new Set,t),i=N(e),a=(0,H.useMemo)(()=>e.disabledKeys?new Set(e.disabledKeys):new Set,[e.disabledKeys]),s=_e(e,(0,H.useCallback)(e=>new De(e,{expandedKeys:n}),[n]),null);return(0,H.useEffect)(()=>{i.focusedKey!=null&&!s.getItem(i.focusedKey)&&i.setFocusedKey(null)},[s,i.focusedKey]),{collection:s,expandedKeys:n,disabledKeys:a,toggleKey:e=>{r(ke(n,e))},setExpandedKeys:r,selectionManager:new R(s,i)}}function ke(e,t){let n=new Set(e);return n.has(t)?n.delete(t):n.add(t),n}var H;function Ae(){return(Ae=e((()=>{V(),L(),F(),H=s(),P(),a()})))()}var U;function W(){return(W=e((()=>{U=new WeakMap})))()}function je(e,t,n){let{shouldFocusWrap:r=!0,onKeyDown:i,onKeyUp:a,...o}=e;!e[`aria-label`]&&!e[`aria-labelledby`]&&console.warn(`An aria-label or aria-labelledby prop is required for accessibility.`);let s=h(e,{labelable:!0}),{listProps:c}=Se({...o,ref:n,selectionManager:t.selectionManager,collection:t.collection,disabledKeys:t.disabledKeys,shouldFocusWrap:r,linkBehavior:`override`});return U.set(t,{onClose:e.onClose,onAction:e.onAction,shouldUseVirtualFocus:e.shouldUseVirtualFocus}),{menuProps:d(s,{onKeyDown:i,onKeyUp:a},{role:`menu`,...c,onKeyDown:t=>{var n;t.key===`Escape`&&!e.shouldUseVirtualFocus||(n=c.onKeyDown)==null||n.call(c,t)}})}}function Me(){return(Me=e((()=>{W(),m(),l(),xe()})))()}function Ne(e,t,n){let{id:r,key:i,closeOnSelect:a,isVirtualized:o,"aria-haspopup":s,onPressStart:c,onPressUp:l,onPress:u,onPressChange:ee,onPressEnd:p,onHoverStart:ne,onHoverChange:re,onHoverEnd:ie,onKeyDown:m,onKeyUp:ae,onFocus:ce,onFocusChange:ue,onBlur:de,selectionManager:g=t.selectionManager}=e,_=!!s,v=_&&e[`aria-expanded`]===`true`,y=e.isDisabled??g.isDisabled(i),b=e.isSelected??g.isSelected(i),x=U.get(t),S=t.collection.getItem(i),C=e.onClose||x.onClose,w=se(),T=t=>{_||(S!=null&&S.props?.onAction?S.props.onAction():e.onAction&&e.onAction(i),x.onAction&&(0,x.onAction)(i),t.target instanceof HTMLAnchorElement&&S&&w.open(t.target,t,S.props.href,S.props.routerOptions))},E=`menuitem`;_||(g.selectionMode===`single`?E=`menuitemradio`:g.selectionMode===`multiple`&&(E=`menuitemcheckbox`));let D=f(),O=f(),k=f(),A={id:r,"aria-disabled":y||void 0,role:E,"aria-label":e[`aria-label`],"aria-labelledby":D,"aria-describedby":[O,k].filter(Boolean).join(` `)||void 0,"aria-controls":e[`aria-controls`],"aria-haspopup":s,"aria-expanded":e[`aria-expanded`]};g.selectionMode!==`none`&&!_&&(A[`aria-checked`]=b),o&&(A[`aria-posinset`]=S?.index,A[`aria-setsize`]=ye(t.collection));let ge=e=>{e.pointerType===`keyboard`&&T(e),c?.(e)},j=()=>{!_&&C&&(a??(g.selectionMode!==`multiple`||g.isLink(i)))&&C()},M=e=>{e.pointerType===`mouse`&&(T(e),j()),l?.(e)},N=e=>{e.pointerType!==`keyboard`&&e.pointerType!==`mouse`&&(T(e),j()),u?.(e)},{itemProps:P,isFocused:F}=fe({id:r,selectionManager:g,key:i,ref:n,shouldSelectOnPressUp:!0,allowsDifferentPressOrigin:!0,linkBehavior:`none`,shouldUseVirtualFocus:x.shouldUseVirtualFocus}),{pressProps:I,isPressed:L}=le({onPressStart:ge,onPress:N,onPressUp:M,onPressChange:ee,onPressEnd:p,isDisabled:y}),{hoverProps:R}=he({isDisabled:y,onHoverStart(e){!te()&&!(v&&s)&&(g.setFocused(!0),g.setFocusedKey(i)),ne?.(e)},onHoverChange:re,onHoverEnd:ie}),{keyboardProps:_e}=pe({onKeyDown:e=>{if(e.repeat)e.continuePropagation();else switch(e.key){case` `:!y&&g.selectionMode===`none`&&!_&&a!==!1&&C&&C();break;case`Enter`:!y&&a!==!1&&!_&&C&&C();break;default:_||e.continuePropagation(),m?.(e)}},onKeyUp:ae}),{focusProps:ve}=me({onBlur:de,onFocus:ce,onFocusChange:ue}),z=h(S?.props);delete z.id;let B=oe(S?.props);return{menuItemProps:{...A,...d(z,B,_?{onFocus:P.onFocus,"data-collection":P[`data-collection`],"data-key":P[`data-key`]}:P,I,R,_e,ve,x.shouldUseVirtualFocus||_?{onMouseDown:e=>e.preventDefault()}:void 0),tabIndex:P.tabIndex!=null&&v&&!x.shouldUseVirtualFocus?-1:P.tabIndex},labelProps:{id:D},descriptionProps:{id:O},keyboardShortcutProps:{id:k},isFocused:F,isFocusVisible:F&&g.isFocused&&te()&&!v,isSelected:b,isPressed:L,isDisabled:y}}function Pe(){return(Pe=e((()=>{W(),ae(),u(),m(),l(),z(),ce(),O(),ee(),D(),E(),_()})))()}function Fe(e){let{heading:t,"aria-label":n}=e,r=c();return{itemProps:{role:`presentation`},headingProps:t?{id:r,role:`presentation`}:{},groupProps:{role:`group`,"aria-label":n,"aria-labelledby":t?r:void 0}}}function Ie(){return(Ie=e((()=>{u()})))()}var Le,G,K;function q(){return(q=e((()=>{Le=t(s(),1),ne(),G=ie(),K=Le.createContext(null)})))()}var Re,ze,Be,Ve;function He(){return(He=e((()=>{r(),w(),Re=i.ul`
  list-style: none;
  margin: 0;
  background-color: var(--menu-bg-clr);
  padding: 8px 0;
  min-width: var(--trigger-width, auto);

  &:focus {
    outline: none;
  }
`,ze=i.ul`
  list-style: none;
  padding: 0px;
`,Be=i.span`
  ${C.Bold}
  display: block;
  padding: 8px 24px 4px 16px;
  color: var(--text-clr-secondary);
  font-size: 1.2rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  line-height: 1;
`,Ve=i.li`
  ${C.Regular}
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
`})))()}function Ue(e){let{menuRef:t,className:n}=e,r=Oe(e),i=B(t),{menuProps:a}=je(e,r,i),{CollectionRenderer:o}=I();return(0,Y.jsx)(Re,{ref:i,className:(0,Ge.default)(`aje-menu`,n),...a,...h(e),children:(0,Y.jsx)(we,{values:[[K.Provider,r],[j.Provider,{render:We}],[M.Provider,{render:Q}]],children:(0,Y.jsx)(o,{collection:e.collection})})})}function We(e,t,n){let r=(0,J.useContext)(K),{CollectionBranchRenderer:i}=I(),{itemProps:a,headingProps:o,groupProps:s}=Fe({heading:e.title,"aria-label":n[`aria-label`]}),c=S({componentClassName:`aje-menu__section`,...e,children:e.title});return(0,Y.jsxs)(Y.Fragment,{children:[n.key!==r.collection.getFirstKey()&&(0,Y.jsx)(Ee,{as:`li`}),(0,Y.jsxs)(`li`,{...a,...c,ref:t,children:[c.children&&(0,Y.jsx)(Be,{...o,children:c.children}),(0,Y.jsx)(ze,{...s,children:(0,Y.jsx)(i,{collection:r.collection,parent:n})})]})]})}var J,Ge,Y,X,Z,Q,$;function Ke(){return(Ke=e((()=>{J=t(s(),1),Ge=t(b(),1),Ae(),Me(),Pe(),Ie(),m(),l(),v(),Te(),be(),Ce(),ve(),x(),A(),re(),ge(),q(),He(),Y=n(),X=(0,J.forwardRef)(function(e,t){return[e,t]=p(G,e,t),(0,Y.jsx)(y,{content:(0,Y.jsx)(de,{...e}),children:n=>n.size>0&&(0,Y.jsx)(Ue,{...e,collection:n,menuRef:t})})}),T(X,`Menu`),Z=ue(`section`,We),T(Z,`Menu.Section`),X.Section=Z,Q=(e,t,n)=>{let r=(0,J.useContext)(K),i=B(t),{menuItemProps:a,isSelected:o}=Ne({key:n.key,"aria-label":e[`aria-label`]},r,i),{focusProps:s,isFocused:c,isFocusVisible:l}=k(),u=S({componentClassName:`aje-menu__item`,...e,children:n.rendered,values:{isSelected:o,isFocused:c,isFocusVisible:l}});return(0,Y.jsx)(Ve,{...d(a,s),...u,as:e.href?`a`:`li`,ref:i,children:u.children})},$=g(`item`,Q),T($,`Menu.Item`),X.Item=$})))()}export{q as i,Ke as n,G as r,X as t};