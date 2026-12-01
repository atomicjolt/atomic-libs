import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{M as n,N as r,kt as i,lt as a}from"./iframe-CiBAhhf8.js";import{a as o,c as s,i as c,l,r as u,s as d}from"./useObjectRef-Bwa2zFAY.js";import{B as f,F as ee,N as p,g as m,m as h}from"./useFocusable-0HkIp6pt.js";import{i as g,n as _,r as v,t as y}from"./utils-DbZQtfJi.js";import{n as b,t as x}from"./filterDOMProps-PICRmxyX.js";import{_ as S,f as te}from"./usePress-P4O8b4Fi.js";import{n as C,t as ne}from"./useSelectableItem-DxZMUqfK.js";import{n as w,r as T}from"./useRenderProps-D7VLNukv.js";import{n as E,t as D}from"./mixins-HObExfSg.js";import{n as O,t as k}from"./useFocusWithin-r-Zy0cxv.js";import{n as A,t as re}from"./useHover-23OcV4Fa.js";import{n as ie,t as ae}from"./useFocusRing-Dr4jJp1F.js";import{n as oe,t as se}from"./useLabel-D5vpgsnF.js";import{a as ce,i as le,l as ue,n as de,s as fe,u as pe}from"./Collection-lcynHRzc.js";import{n as j,t as me}from"./useCollectionRenderer-Bh6QVyxz.js";import{n as he,t as ge}from"./getItemCount-CxEAiuhM.js";import{n as _e,t as ve}from"./useListState-Dj491qVJ.js";import{n as ye,t as be}from"./useForwardedRef-wWz8ZO9G.js";import{n as M,t as N}from"./useSelectableList-CxVwLCrG.js";import{n as xe,t as Se}from"./Label.component-BzyYbmWP.js";import{n as Ce,t as we}from"./Provider-D0imQUMR.js";import{n as Te,t as Ee}from"./Divider.component-BL8LMxnn.js";function De(e){return typeof e==`string`?e.replace(/\s*/g,``):``+e}function P(e,t){let n=F.get(e);if(!n)throw Error(`Unknown list`);return`${n.id}-option-${De(t)}`}var F;function I(){return(I=e((()=>{F=new WeakMap})))()}function Oe(e,t,n){let r=x(e,{labelable:!0}),i=e.selectionBehavior||`toggle`,a=e.linkBehavior||(i===`replace`?`action`:`override`);i===`toggle`&&a===`action`&&(a=`override`);let{listProps:o}=N({...e,ref:n,selectionManager:t.selectionManager,collection:t.collection,disabledKeys:t.disabledKeys,linkBehavior:a}),{focusWithinProps:c}=k({onFocusWithin:e.onFocus,onBlurWithin:e.onBlur,onFocusWithinChange:e.onFocusChange}),l=s(e.id);F.set(t,{id:l,shouldUseVirtualFocus:e.shouldUseVirtualFocus,shouldSelectOnPressUp:e.shouldSelectOnPressUp,shouldFocusOnHover:e.shouldFocusOnHover,isVirtualized:e.isVirtualized,onAction:e.onAction,linkBehavior:a});let{labelProps:d,fieldProps:f}=se({...e,id:l,labelElementType:`span`});return{labelProps:d,listBoxProps:u(r,c,t.selectionManager.selectionMode===`multiple`?{"aria-multiselectable":`true`}:{},{role:`listbox`,...u(f,o)})}}function L(){return(L=e((()=>{I(),b(),l(),c(),O(),oe(),M()})))()}function ke(e,t,n){let{key:r}=e,i=F.get(t),a=e.isDisabled??t.selectionManager.isDisabled(r),s=e.isSelected??t.selectionManager.isSelected(r),c=e.shouldSelectOnPressUp??i?.shouldSelectOnPressUp,l=e.shouldFocusOnHover??i?.shouldFocusOnHover,f=e.shouldUseVirtualFocus??i?.shouldUseVirtualFocus,m=e.isVirtualized??i?.isVirtualized,g=d(),_=d(),v={role:`option`,"aria-disabled":a||void 0,"aria-selected":t.selectionManager.selectionMode===`none`?void 0:s};ee()&&p()||(v[`aria-label`]=e[`aria-label`],v[`aria-labelledby`]=g,v[`aria-describedby`]=_);let y=t.collection.getItem(r);if(m){let e=Number(y?.index);v[`aria-posinset`]=Number.isNaN(e)?void 0:e+1,v[`aria-setsize`]=ge(t.collection)}let b=i?.onAction?()=>i?.onAction?.call(i,r):void 0,S=P(t,r),{itemProps:C,isPressed:w,isFocused:T,hasAction:E,allowsSelection:D}=ne({selectionManager:t.selectionManager,key:r,ref:n,shouldSelectOnPressUp:c,allowsDifferentPressOrigin:c&&l,isVirtualized:m,shouldUseVirtualFocus:f,isDisabled:a,onAction:b||y!=null&&y.props?.onAction?o(y?.props?.onAction,b):void 0,linkBehavior:i?.linkBehavior,id:S}),{hoverProps:O}=re({isDisabled:a||!l,onHoverStart(){h()||(t.selectionManager.setFocused(!0),t.selectionManager.setFocusedKey(r))}}),k=x(y?.props);delete k.id;let A=te(y?.props);return{optionProps:{...v,...u(k,C,O,A),id:S},labelProps:{id:g},descriptionProps:{id:_},isFocused:T,isFocusVisible:T&&t.selectionManager.isFocused&&h(),isSelected:s,isDisabled:a,isPressed:w,allowsSelection:D,hasAction:E}}function R(){return(R=e((()=>{I(),l(),f(),b(),S(),c(),he(),A(),m(),C()})))()}function Ae(e){let{heading:t,"aria-label":n}=e,r=s();return{itemProps:{role:`presentation`},headingProps:t?{id:r,role:`presentation`}:{},groupProps:{role:`group`,"aria-label":n,"aria-labelledby":t?r:void 0}}}function z(){return(z=e((()=>{l()})))()}var B,V,H,U;function W(){return(W=e((()=>{r(),D(),B=n.ul`
  list-style: none;
  background-color: var(--listbox-bg-clr);
  padding: 8px 0;
  margin: 0;
  min-width: var(--trigger-width, auto);

  &:focus {
    outline: none;
  }
`,V=n.ul`
  list-style: none;
  padding: 0px;
`,H=n.span`
  ${E.Regular}
  color: var(--text-clr-secondary);
  line-height: 1;
  padding: 6px 24px 6px 16px;
  font-size: 1.2rem;
  text-transform: uppercase;
`,U=n.li`
  ${E.Regular}
  ${E.FocusVisible()}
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
`})))()}var G,K,q;function J(){return(J=e((()=>{G=i(),_(),K=(0,G.createContext)(null),q=y()})))()}function je(e){let t=ve(e);return(0,Z.jsx)(Y,{...e,state:t})}function Y(e){let{state:t,className:n,size:r=`medium`,listBoxRef:i}=e,{listBoxProps:a,labelProps:o}=Oe(e,t,i),{CollectionRenderer:s}=j(),c=T({componentClassName:`aje-listbox`,className:n,size:r});return(0,Z.jsxs)(Z.Fragment,{children:[e.label&&(0,Z.jsx)(Se,{...o,children:e.label}),(0,Z.jsx)(B,{...a,...c,ref:i,children:(0,Z.jsx)(we,{values:[[de.Provider,{render:Ne}],[le.Provider,{render:Me}],[K.Provider,t]],children:(0,Z.jsx)(s,{collection:t.collection})})})]})}function Me(e,t,n){let r=(0,X.useContext)(K),{itemProps:i,headingProps:a,groupProps:o}=Ae({heading:n.rendered,"aria-label":n[`aria-label`]}),s=T({componentClassName:`aje-listbox__section`,...e,children:e.title}),{CollectionBranchRenderer:c}=j();return(0,Z.jsxs)(Z.Fragment,{children:[n.key!==r.collection.getFirstKey()&&(0,Z.jsx)(Ee,{as:`li`}),(0,Z.jsxs)(`li`,{...i,ref:t,children:[s.children&&(0,Z.jsx)(H,{...a,children:s.children}),(0,Z.jsx)(V,{...o,...s,children:(0,Z.jsx)(c,{collection:r.collection,parent:n})})]})]})}function Ne(e,t,n){let r=(0,X.useContext)(K),i=ye(t),{optionProps:a,isSelected:o}=ke({key:n.key},r,i),{focusProps:s,isFocused:c,isFocusVisible:l}=ie(),d=T({componentClassName:`aje-listbox__item`,...e,children:n.rendered,values:{isSelected:o,isFocused:c,isFocusVisible:l},selectors:{"data-selected":o}});return(0,Z.jsx)(U,{...u(a,s),...d,as:e.href?`a`:`li`,ref:i,children:d.children})}var X,Z,Q;function $(){return($=e((()=>{X=t(i(),1),_e(),L(),z(),R(),c(),pe(),w(),ae(),be(),me(),xe(),Te(),Ce(),ce(),v(),W(),J(),Z=a(),Q=(0,X.forwardRef)(function(e,t){let n=(0,X.useContext)(K);return[e,t]=g(q,e,t),n?(0,Z.jsx)(Y,{...e,state:n,listBoxRef:t}):(0,Z.jsx)(fe,{content:(0,Z.jsx)(ue,{...e}),children:n=>(0,Z.jsx)(je,{...e,collection:n,listBoxRef:t})})}),Q.displayName=`ListBox`;try{Y.displayName=`ListBox`,Y.__docgenInfo={description:``,displayName:`ListBox`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Dropdowns/ListBox/ListBox.component.tsx`,methods:[],props:{state:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Dropdowns/ListBox/ListBox.component.tsx`,name:`InternalListBoxProps`}],description:``,name:`state`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Dropdowns/ListBox/ListBox.component.tsx`,name:`InternalListBoxProps`},required:!0,tags:{},type:{name:`ListState<T>`}},listBoxRef:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Dropdowns/ListBox/ListBox.component.tsx`,name:`InternalListBoxProps`}],description:``,name:`listBoxRef`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Dropdowns/ListBox/ListBox.component.tsx`,name:`InternalListBoxProps`},required:!0,tags:{},type:{name:`RefObject<HTMLUListElement | null>`}},className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderClassName<never>`}},size:{defaultValue:{value:`"medium"`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Dropdowns/ListBox/ListBox.types.ts`,name:`ListBoxProps`}],description:`The size of the listbox`,name:`size`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Dropdowns/ListBox/ListBox.types.ts`,name:`ListBoxProps`},required:!1,tags:{default:`"medium"`},type:{name:`enum`,raw:`ExtendedSize`,value:[{value:`"small"`},{value:`"medium"`},{value:`"large"`},{value:`"auto"`},{value:`"full"`}]}},style:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`style`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderStyle<never>`}}},tags:{}}}catch{}})))()}export{J as a,I as c,K as i,$ as n,F as o,q as r,P as s,Q as t};