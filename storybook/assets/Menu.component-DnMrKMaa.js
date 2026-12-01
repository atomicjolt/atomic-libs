import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{M as n,N as r,kt as i,lt as a,n as o,r as s}from"./iframe-CBLuKBTp.js";import{c,i as l,l as u,r as d,s as f}from"./useObjectRef-nGHp7Aqn.js";import{a as ee,c as te,g as p,m as ne,o as re,s as ie}from"./useFocusable-Co6acrHI.js";import{i as m,n as ae,r as oe,t as se}from"./utils-BcS_aQqX.js";import{n as h,t as g}from"./filterDOMProps-PICRmxyX.js";import{_ as ce,f as le,m as ue,n as de,t as fe}from"./usePress-CG1Ptts2.js";import{n as _,t as pe}from"./useSelectableItem-C9bhearB.js";import{t as v}from"./classnames-ByQ139WD.js";import{n as y,r as b}from"./useRenderProps-Bdd5dia2.js";import{n as x,t as S}from"./mixins-57aXlzzn.js";import{n as C}from"./displayName-0Awchjqj.js";import{n as w,t as me}from"./useHover-MYURC5-A.js";import{n as he,t as T}from"./useFocusRing-CX1UIr7s.js";import{a as E,c as D,i as O,l as k,n as A,o as ge,s as j,u as M}from"./Collection-CRdYvJda.js";import{a as N,c as P,i as F,n as I,o as L,r as R,s as z,t as _e}from"./useCollectionRenderer-D4XBVRKZ.js";import{n as B,t as ve}from"./getItemCount-B53gekPP.js";import{n as V,t as ye}from"./useForwardedRef-CwOSEV2P.js";import{n as be,t as xe}from"./useSelectableList-cymWhmxz.js";import{n as Se,t as Ce}from"./Provider-Bl9UyjOG.js";import{n as we,t as Te}from"./Divider.component-D_M17inf.js";var Ee;function De(){return(De=e((()=>{Ee=class{*[Symbol.iterator](){yield*this.iterable}get size(){return this.keyMap.size}getKeys(){return this.keyMap.keys()}getKeyBefore(e){let t=this.keyMap.get(e);return t?t.prevKey??null:null}getKeyAfter(e){let t=this.keyMap.get(e);return t?t.nextKey??null:null}getFirstKey(){return this.firstKey}getLastKey(){return this.lastKey}getItem(e){return this.keyMap.get(e)??null}at(e){let t=[...this.getKeys()];return this.getItem(t[e])}constructor(e,{expandedKeys:t}={}){this.keyMap=new Map,this.firstKey=null,this.lastKey=null,this.iterable=e,t||=new Set;let n=e=>{if(this.keyMap.set(e.key,e),e.childNodes&&(e.type===`section`||t.has(e.key)))for(let t of e.childNodes)n(t)};for(let t of e)n(t);let r=null,i=0;for(let[e,t]of this.keyMap)r?(r.nextKey=e,t.prevKey=r.key):(this.firstKey=e,t.prevKey=void 0),t.type===`item`&&(t.index=i++),r=t,r.nextKey=void 0;this.lastKey=r?.key??null}}})))()}function Oe(e){let{onExpandedChange:t}=e,[n,r]=o(e.expandedKeys?new Set(e.expandedKeys):void 0,e.defaultExpandedKeys?new Set(e.defaultExpandedKeys):new Set,t),i=N(e),a=(0,H.useMemo)(()=>e.disabledKeys?new Set(e.disabledKeys):new Set,[e.disabledKeys]),s=z(e,(0,H.useCallback)(e=>new Ee(e,{expandedKeys:n}),[n]),null);return(0,H.useEffect)(()=>{i.focusedKey!=null&&!s.getItem(i.focusedKey)&&i.setFocusedKey(null)},[s,i.focusedKey]),{collection:s,expandedKeys:n,disabledKeys:a,toggleKey:e=>{r(ke(n,e))},setExpandedKeys:r,selectionManager:new R(s,i)}}function ke(e,t){let n=new Set(e);return n.has(t)?n.delete(t):n.add(t),n}var H;function Ae(){return(Ae=e((()=>{De(),L(),F(),H=i(),P(),s()})))()}var U;function W(){return(W=e((()=>{U=new WeakMap})))()}function je(e,t,n){let{shouldFocusWrap:r=!0,onKeyDown:i,onKeyUp:a,...o}=e;!e[`aria-label`]&&!e[`aria-labelledby`]&&console.warn(`An aria-label or aria-labelledby prop is required for accessibility.`);let s=g(e,{labelable:!0}),{listProps:c}=xe({...o,ref:n,selectionManager:t.selectionManager,collection:t.collection,disabledKeys:t.disabledKeys,shouldFocusWrap:r,linkBehavior:`override`});return U.set(t,{onClose:e.onClose,onAction:e.onAction,shouldUseVirtualFocus:e.shouldUseVirtualFocus}),{menuProps:d(s,{onKeyDown:i,onKeyUp:a},{role:`menu`,...c,onKeyDown:t=>{var n;t.key===`Escape`&&!e.shouldUseVirtualFocus||(n=c.onKeyDown)==null||n.call(c,t)}})}}function Me(){return(Me=e((()=>{W(),h(),l(),be()})))()}function Ne(e,t,n){let{id:r,key:i,closeOnSelect:a,isVirtualized:o,"aria-haspopup":s,onPressStart:c,onPressUp:l,onPress:u,onPressChange:te,onPressEnd:p,onHoverStart:re,onHoverChange:m,onHoverEnd:ae,onKeyDown:oe,onKeyUp:se,onFocus:h,onFocusChange:ce,onBlur:de,selectionManager:_=t.selectionManager}=e,v=!!s,y=v&&e[`aria-expanded`]===`true`,b=e.isDisabled??_.isDisabled(i),x=e.isSelected??_.isSelected(i),S=U.get(t),C=t.collection.getItem(i),w=e.onClose||S.onClose,he=ue(),T=t=>{v||(C!=null&&C.props?.onAction?C.props.onAction():e.onAction&&e.onAction(i),S.onAction&&(0,S.onAction)(i),t.target instanceof HTMLAnchorElement&&C&&he.open(t.target,t,C.props.href,C.props.routerOptions))},E=`menuitem`;v||(_.selectionMode===`single`?E=`menuitemradio`:_.selectionMode===`multiple`&&(E=`menuitemcheckbox`));let D=f(),O=f(),k=f(),A={id:r,"aria-disabled":b||void 0,role:E,"aria-label":e[`aria-label`],"aria-labelledby":D,"aria-describedby":[O,k].filter(Boolean).join(` `)||void 0,"aria-controls":e[`aria-controls`],"aria-haspopup":s,"aria-expanded":e[`aria-expanded`]};_.selectionMode!==`none`&&!v&&(A[`aria-checked`]=x),o&&(A[`aria-posinset`]=C?.index,A[`aria-setsize`]=ve(t.collection));let ge=e=>{e.pointerType===`keyboard`&&T(e),c?.(e)},j=()=>{!v&&w&&(a??(_.selectionMode!==`multiple`||_.isLink(i)))&&w()},M=e=>{e.pointerType===`mouse`&&(T(e),j()),l?.(e)},N=e=>{e.pointerType!==`keyboard`&&e.pointerType!==`mouse`&&(T(e),j()),u?.(e)},{itemProps:P,isFocused:F}=pe({id:r,selectionManager:_,key:i,ref:n,shouldSelectOnPressUp:!0,allowsDifferentPressOrigin:!0,linkBehavior:`none`,shouldUseVirtualFocus:S.shouldUseVirtualFocus}),{pressProps:I,isPressed:L}=fe({onPressStart:ge,onPress:N,onPressUp:M,onPressChange:te,onPressEnd:p,isDisabled:b}),{hoverProps:R}=me({isDisabled:b,onHoverStart(e){!ne()&&!(y&&s)&&(_.setFocused(!0),_.setFocusedKey(i)),re?.(e)},onHoverChange:m,onHoverEnd:ae}),{keyboardProps:z}=ee({onKeyDown:e=>{if(e.repeat)e.continuePropagation();else switch(e.key){case` `:!b&&_.selectionMode===`none`&&!v&&a!==!1&&w&&w();break;case`Enter`:!b&&a!==!1&&!v&&w&&w();break;default:v||e.continuePropagation(),oe?.(e)}},onKeyUp:se}),{focusProps:_e}=ie({onBlur:de,onFocus:h,onFocusChange:ce}),B=g(C?.props);delete B.id;let V=le(C?.props);return{menuItemProps:{...A,...d(B,V,v?{onFocus:P.onFocus,"data-collection":P[`data-collection`],"data-key":P[`data-key`]}:P,I,R,z,_e,S.shouldUseVirtualFocus||v?{onMouseDown:e=>e.preventDefault()}:void 0),tabIndex:P.tabIndex!=null&&y&&!S.shouldUseVirtualFocus?-1:P.tabIndex},labelProps:{id:D},descriptionProps:{id:O},keyboardShortcutProps:{id:k},isFocused:F,isFocusVisible:F&&_.isFocused&&ne()&&!y,isSelected:x,isPressed:L,isDisabled:b}}function Pe(){return(Pe=e((()=>{W(),ce(),u(),h(),l(),B(),de(),w(),p(),re(),te(),_()})))()}function Fe(e){let{heading:t,"aria-label":n}=e,r=c();return{itemProps:{role:`presentation`},headingProps:t?{id:r,role:`presentation`}:{},groupProps:{role:`group`,"aria-label":n,"aria-labelledby":t?r:void 0}}}function Ie(){return(Ie=e((()=>{u()})))()}var Le,G,K;function q(){return(q=e((()=>{Le=t(i(),1),ae(),G=se(),K=Le.createContext(null)})))()}var Re,ze,Be,Ve;function He(){return(He=e((()=>{r(),S(),Re=n.ul`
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
  ${x.Bold}
  display: block;
  padding: 8px 24px 4px 16px;
  color: var(--text-clr-secondary);
  font-size: 1.2rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  line-height: 1;
`,Ve=n.li`
  ${x.Regular}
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
`})))()}function Ue(e){let{menuRef:t,className:n}=e,r=Oe(e),i=V(t),{menuProps:a}=je(e,r,i),{CollectionRenderer:o}=I();return(0,Y.jsx)(Re,{ref:i,className:(0,Ge.default)(`aje-menu`,n),...a,...g(e),children:(0,Y.jsx)(Ce,{values:[[K.Provider,r],[O.Provider,{render:We}],[A.Provider,{render:Q}]],children:(0,Y.jsx)(o,{collection:e.collection})})})}function We(e,t,n){let r=(0,J.useContext)(K),{CollectionBranchRenderer:i}=I(),{itemProps:a,headingProps:o,groupProps:s}=Fe({heading:e.title,"aria-label":n[`aria-label`]}),c=b({componentClassName:`aje-menu__section`,...e,children:e.title});return(0,Y.jsxs)(Y.Fragment,{children:[n.key!==r.collection.getFirstKey()&&(0,Y.jsx)(Te,{as:`li`}),(0,Y.jsxs)(`li`,{...a,...c,ref:t,children:[c.children&&(0,Y.jsx)(Be,{...o,children:c.children}),(0,Y.jsx)(ze,{...s,children:(0,Y.jsx)(i,{collection:r.collection,parent:n})})]})]})}var J,Ge,Y,X,Z,Q,$;function Ke(){return(Ke=e((()=>{J=t(i(),1),Ge=t(v(),1),Ae(),Me(),Pe(),Ie(),h(),l(),M(),we(),ye(),Se(),_e(),y(),T(),oe(),E(),q(),He(),Y=a(),X=(0,J.forwardRef)(function(e,t){return[e,t]=m(G,e,t),(0,Y.jsx)(j,{content:(0,Y.jsx)(k,{...e}),children:n=>n.size>0&&(0,Y.jsx)(Ue,{...e,collection:n,menuRef:t})})}),C(X,`Menu`),Z=D(`section`,We),C(Z,`Menu.Section`),X.Section=Z,Q=(e,t,n)=>{let r=(0,J.useContext)(K),i=V(t),{menuItemProps:a,isSelected:o}=Ne({key:n.key,"aria-label":e[`aria-label`]},r,i),{focusProps:s,isFocused:c,isFocusVisible:l}=he(),u=b({componentClassName:`aje-menu__item`,...e,children:n.rendered,values:{isSelected:o,isFocused:c,isFocusVisible:l}});return(0,Y.jsx)(Ve,{...d(a,s),...u,as:e.href?`a`:`li`,ref:i,children:u.children})},$=ge(`item`,Q),C($,`Menu.Item`),X.Item=$;try{X.displayName=`Menu`,X.__docgenInfo={description:`A Menu is a collection of items that the user can select.
When an item in the menu is selected, an associated action is performed`,displayName:`Menu`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Dropdowns/Menu/Menu.component.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderClassName<never>`}},style:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`style`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderStyle<never>`}}},tags:{}}}catch{}})))()}export{q as i,Ke as n,G as r,X as t};