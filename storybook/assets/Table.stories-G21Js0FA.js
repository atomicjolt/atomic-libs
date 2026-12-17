import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as n,Ct as r,F as i,Rt as a,S as o,St as s,n as c,r as l,zt as u}from"./iframe-DXHPnTil.js";import{c as d,f,i as p,l as m,p as h,r as g}from"./useObjectRef-BKU6Sz5l.js";import{M as _,T as ee,_ as te,c as ne,g as re,i as v,j as ie,v as ae}from"./focusSafely-Iovxok1S.js";import{d as oe,u as se}from"./usePress-BBciuGv6.js";import{t as ce}from"./isScrollable-B1kvDy3s.js";import{n as le,t as ue}from"./getScrollParent-DCrM_mNF.js";import{n as de,t as fe}from"./useDescription-C7HqnL81.js";import{n as pe,t as me}from"./context-DI4n8Lrx.js";import{n as he,r as ge}from"./useLocalizedStringFormatter-BA4hnuyc.js";import{n as _e,t as ve}from"./MaterialIcon.component-B2n-4qQ7.js";import{n as ye,t as be}from"./IconButton.component-BKE3W_tE.js";import{n as xe,t as y}from"./Flex.component-BMiGK84B.js";import{n as Se,t as Ce}from"./Button.component-DewGRuew.js";import{n as we,t as b}from"./Table.component-ByLOZ7dH.js";import{f as Te,s as x}from"./helpers-CEMSm09r.js";import{A as S,C as Ee,D as De,E as Oe,M as C,N as ke,O as Ae,P as je,S as Me,T as w,_ as T,a as Ne,b as E,c as Pe,d as Fe,f as D,g as Ie,h as Le,i as Re,j as ze,k as Be,l as Ve,m as He,n as Ue,o as We,p as Ge,r as Ke,s as qe,t as Je,u as Ye,v as Xe,x as Ze,y as Qe}from"./useDrop-Cx_PQoNk.js";import{n as $e,t as et}from"./Text.component-BECh2W-2.js";import{n as tt,t as O}from"./Pagination.component-DjyZmQ_3.js";function nt(e){let{getItems:t,isDisabled:n,collection:r,selectionManager:i,onDragStart:a,onDragMove:o,onDragEnd:s,preview:c,getAllowedDropOperations:l}=e,[,u]=(0,k.useState)(!1),d=(0,k.useRef)(new Set),f=(0,k.useRef)(null),p=e=>{let t=new Set(i.isSelected(e)?new Set([...i.selectedKeys].filter(e=>!!r.getItem(e))):[]);return t.add(e),t};return{collection:r,selectionManager:i,get draggedKey(){return f.current},get draggingKeys(){return d.current},isDragging(e){return d.current.has(e)},getKeysForDrag:p,getItems(e){return t(p(e))},isDisabled:n,preview:c,getAllowedDropOperations:l,startDrag(e,t){let n=p(e);d.current=n,f.current=e,i.setFocused(!1),u(!0),typeof a==`function`&&a({...t,keys:n})},moveDrag(e){typeof o==`function`&&o({...e,keys:d.current})},endDrag(e){let{isInternal:t}=e;typeof s==`function`&&s({...e,keys:d.current,isInternal:t}),d.current=new Set,f.current=null,u(!1)}}}var k;function rt(){return(rt=e((()=>{k=a()})))()}function it(e){let{acceptedDragTypes:t=`all`,isDisabled:n,onInsert:r,onRootDrop:i,onItemDrop:a,onReorder:o,shouldAcceptItemDrop:s,collection:c,selectionManager:l,onDropEnter:u,getDropOperation:d,onDrop:f}=e,[p,m]=(0,ot.useState)(null),h=(0,ot.useRef)(null),g=e=>{if(e.dropPosition===`before`){let t=c.getKeyBefore(e.key);return t==null?null:{type:`item`,key:t,dropPosition:`after`}}if(e.dropPosition===`after`){let t=c.getKeyAfter(e.key);return t==null?null:{type:`item`,key:t,dropPosition:`before`}}return null},_=(0,ot.useCallback)(e=>{let{target:c,types:l,allowedOperations:u,isInternal:p,draggingKeys:m}=e;if(n||!c)return`cancel`;if(t===`all`||t.some(e=>l.has(e))){let e=r&&c.type===`item`&&!p&&(c.dropPosition===`before`||c.dropPosition===`after`),t=o&&c.type===`item`&&p&&(c.dropPosition===`before`||c.dropPosition===`after`),n=i&&c.type===`root`&&!p,h=a&&c.type===`item`&&c.dropPosition===`on`&&!(p&&c.key!=null&&m.has(c.key))&&(!s||s(c,l));if(f||e||t||n||h)return d?d(c,l,u):u[0]}return`cancel`},[n,t,d,r,i,a,s,o,f]);return{collection:c,selectionManager:l,isDisabled:n,target:p,setTarget(t){if(this.isDropTarget(t))return;let n=h.current;n&&typeof e.onDropExit==`function`&&e.onDropExit({type:`dropexit`,x:0,y:0,target:n}),t&&typeof u==`function`&&u({type:`dropenter`,x:0,y:0,target:t}),h.current=t??null,m(t??null)},isDropTarget(e){let t=h.current;return!t||!e?!1:at(e,t)?!0:e?.type===`item`&&t?.type===`item`&&e.key!==t.key&&e.dropPosition!==t.dropPosition&&e.dropPosition!==`on`&&t.dropPosition!==`on`?at(g(e),t)||at(e,g(t)):!1},getDropOperation(e){return _(e)}}}function at(e,t){if(!e)return!t;switch(e.type){case`root`:return t?.type===`root`;case`item`:return t?.type===`item`&&t?.key===e.key&&t?.dropPosition===e.dropPosition}}var ot;function st(){return(st=e((()=>{ot=a()})))()}function ct(e){return e&&e.__esModule?e.default:e}function lt(e){let{hasDragButton:t,isDisabled:n}=e,r=he(ct(Ne),`@react-aria/dnd`),i=(0,A.useRef)({options:e,x:0,y:0}).current;i.options=e;let a=(0,A.useRef)(!1),[o,s]=(0,A.useState)(!1),c=e=>{a.current=e,s(e)},{addGlobalListener:l,removeAllGlobalListeners:u}=se(),d=(0,A.useRef)(null),p=t=>{if(t.defaultPrevented)return;if(t.stopPropagation(),d.current===`virtual`){t.preventDefault(),_(t.target),d.current=null;return}typeof e.onDragStart==`function`&&e.onDragStart({type:`dragstart`,x:t.clientX,y:t.clientY});let n=e.getItems();Be(t.dataTransfer,n);let r=C.all;if(typeof e.getAllowedDropOperations==`function`){let t=e.getAllowedDropOperations();r=C.none;for(let e of t)r|=C[e]||C.none}Ie(r),t.dataTransfer.effectAllowed=ke[r]||`none`,typeof e.preview?.current==`function`&&e.preview.current(n,e=>{if(!e)return;let n=e.getBoundingClientRect(),r=t.currentTarget.getBoundingClientRect(),i=t.clientX-r.x,a=t.clientY-r.y;(i>n.width||a>n.height)&&(i=n.width/2,a=n.height/2);let o=2*Math.round(n.height/2);e.style.height=`${o}px`,t.dataTransfer.setDragImage(e,i,a)}),l(window,`drop`,e=>{e.preventDefault(),e.stopPropagation(),console.warn(`Drags initiated from the React Aria useDrag hook may only be dropped on a target created with useDrop. This ensures that a keyboard and screen reader accessible alternative is available.`)},{once:!0}),i.x=t.clientX,i.y=t.clientY,requestAnimationFrame(()=>{c(!0)})},m=t=>{t.stopPropagation(),(t.clientX!==i.x||t.clientY!==i.y)&&(typeof e.onDragMove==`function`&&e.onDragMove({type:`dragmove`,x:t.clientX,y:t.clientY}),i.x=t.clientX,i.y=t.clientY)},h=t=>{if(t.stopPropagation(),typeof e.onDragEnd==`function`){let n={type:`dragend`,x:t.clientX,y:t.clientY,dropOperation:ze[t.dataTransfer.dropEffect]};Me&&(n.dropOperation=ze[Me]),e.onDragEnd(n)}c(!1),u(),Ie(C.none),Le(void 0)};f(()=>()=>{if(a.current){if(typeof i.options.onDragEnd==`function`){let e={type:`dragend`,x:0,y:0,dropOperation:ze[Me||`none`]};i.options.onDragEnd(e)}c(!1),Ie(C.none),Le(void 0)}},[i]);let g=e=>{(e.pointerType===`keyboard`||e.pointerType===`virtual`)&&_(e.target)},_=e=>{if(typeof i.options.onDragStart==`function`){let t=e.getBoundingClientRect();i.options.onDragStart({type:`dragstart`,x:t.x+t.width/2,y:t.y+t.height/2})}Ve({element:e,items:i.options.getItems(),allowedDropOperations:typeof i.options.getAllowedDropOperations==`function`?i.options.getAllowedDropOperations():[`move`,`copy`,`link`],onDragEnd(e){c(!1),typeof i.options.onDragEnd==`function`&&i.options.onDragEnd(e)}},r),c(!0)},ee=He(),ne=o?ut[ee].end:ut[ee].start,v=fe(r.format(ne)),ie={};return t||(ie={...v,onPointerDown(e){if(d.current=re(e.nativeEvent)?`virtual`:e.pointerType,e.width<1&&e.height<1)d.current=`virtual`;else{let t=e.currentTarget.getBoundingClientRect(),n=e.clientX-t.x,r=e.clientY-t.y,i=t.width/2,a=t.height/2;Math.abs(n-i)<=.5&&Math.abs(r-a)<=.5?d.current=`virtual`:d.current=e.pointerType}},onKeyDownCapture(e){e.target===e.currentTarget&&e.key===`Enter`&&(e.preventDefault(),e.stopPropagation())},onKeyUpCapture(e){e.target===e.currentTarget&&e.key===`Enter`&&(e.preventDefault(),e.stopPropagation(),_(e.target))},onClick(e){(te(e.nativeEvent)||d.current===`virtual`)&&(e.preventDefault(),e.stopPropagation(),_(e.target))}}),n?{dragProps:{draggable:`false`},dragButtonProps:{},isDragging:!1}:{dragProps:{...ie,draggable:`true`,onDragStart:p,onDrag:m,onDragEnd:h},dragButtonProps:{...v,onPress:g},isDragging:o}}var A,ut;function dt(){return(dt=e((()=>{D(),je(),S(),We(),A=a(),oe(),h(),de(),ae(),ge(),ut={keyboard:{start:`dragDescriptionKeyboard`,end:`endDragKeyboard`},touch:{start:`dragDescriptionTouch`,end:`endDragTouch`},virtual:{start:`dragDescriptionVirtual`,end:`endDragVirtual`}}})))()}function ft(e){let t=(0,j.useRef)(null),n=(0,j.useRef)(!0),r=(0,j.useRef)(!0);(0,j.useEffect)(()=>{if(e.current){t.current=ce(e.current)?e.current:ue(e.current);let i=window.getComputedStyle(t.current);n.current=/(auto|scroll)/.test(i.overflowX),r.current=/(auto|scroll)/.test(i.overflowY)}},[e]);let i=(0,j.useRef)({timer:void 0,dx:0,dy:0}).current;(0,j.useEffect)(()=>()=>{i.timer&&=(cancelAnimationFrame(i.timer),void 0)},[i]);let a=(0,j.useCallback)(()=>{n.current&&t.current&&(t.current.scrollLeft+=i.dx),r.current&&t.current&&(t.current.scrollTop+=i.dy),i.timer&&=requestAnimationFrame(a)},[t,i]);return{move(e,n){if(!ee()||ie()||!t.current)return;let r=t.current.getBoundingClientRect(),o=M,s=M,c=r.height-M,l=r.width-M;e<o||e>l||n<s||n>c?(e<o?i.dx=e-o:e>l&&(i.dx=e-l),n<s?i.dy=n-s:n>c&&(i.dy=n-c),i.timer||=requestAnimationFrame(a)):this.stop()},stop(){i.timer&&=(cancelAnimationFrame(i.timer),void 0)}}}var j,M;function pt(){return(pt=e((()=>{le(),_(),j=a(),M=20})))()}function mt(e,t,n){let r=(0,N.useRef)({props:e,state:t,nextTarget:null,dropOperation:null}).current;r.props=e,r.state=t;let i=(0,N.useCallback)(async e=>{let{onInsert:t,onRootDrop:i,onItemDrop:a,onReorder:o,acceptedDragTypes:s=`all`,shouldAcceptItemDrop:c}=r.props,{draggingKeys:l}=T,u=E(n),{target:d,dropOperation:f,items:p}=e,m=p;(s!==`all`||c)&&(m=p.filter(e=>{let t;return t=e.kind===`directory`?new Set([Ee]):e.kind===`file`?new Set([e.type]):e.types,s===`all`||s.some(e=>t.has(e))?d.type===`item`&&d.dropPosition===`on`&&c?c(d,t):!0:!1})),m.length>0&&(d.type===`root`&&i&&await i({items:m,dropOperation:f}),d.type===`item`&&(d.dropPosition===`on`&&a&&await a({items:m,dropOperation:f,isInternal:u,target:d}),d.dropPosition!==`on`&&(!u&&t&&await t({items:m,dropOperation:f,target:d}),u&&o&&await o({keys:l,dropOperation:f,target:d}))))},[r,n]),a=ft(n),{dropProps:o}=Je({ref:n,onDropEnter(){r.nextTarget!=null&&t.setTarget(r.nextTarget)},onDropMove(e){r.nextTarget!=null&&t.setTarget(r.nextTarget),a.move(e.x,e.y)},getDropOperationForPoint(i,a,o,s){let{draggingKeys:c,dropCollectionRef:l}=T,u=E(n),d=e.dropTargetDelegate.getDropTargetFromPoint(o,s,e=>t.getDropOperation({target:e,types:i,allowedOperations:a,isInternal:u,draggingKeys:c})!==`cancel`);if(!d)return r.dropOperation=`cancel`,r.nextTarget=null,`cancel`;if(r.dropOperation=t.getDropOperation({target:d,types:i,allowedOperations:a,isInternal:u,draggingKeys:c}),r.dropOperation===`cancel`){let e={type:`root`},n=t.getDropOperation({target:e,types:i,allowedOperations:a,isInternal:u,draggingKeys:c});n!==`cancel`&&(d=e,r.dropOperation=n)}return d&&r.dropOperation!==`cancel`&&n?.current!==l?.current&&w(n),r.nextTarget=r.dropOperation===`cancel`?null:d,r.dropOperation},onDropExit(){w(void 0),t.setTarget(null),a.stop()},onDropActivate(n){t.target?.type===`item`&&t.target?.dropPosition===`on`&&typeof e.onDropActivate==`function`&&e.onDropActivate({type:`dropactivate`,x:n.x,y:n.y,target:t.target})},onDrop(e){w(n),t.target&&l(e,t.target);let{draggingCollectionRef:r}=T;r??Xe()}}),s=(0,N.useRef)(null),c=(0,N.useCallback)(()=>{let{state:e}=r;if(s.current){let{target:t,collection:n,selectedKeys:r,focusedKey:i,isInternal:a,draggingKeys:o}=s.current;if(e.collection.size>n.size&&e.selectionManager.isSelectionEqual(r)){let t=new Set;for(let r of e.collection.getKeys())n.getItem(r)||t.add(r);if(e.selectionManager.setSelectedKeys(t),e.selectionManager.focusedKey===i){let n=t.keys().next().value,r=e.collection.getItem(n);r?.type===`cell`&&(n=r.parentKey),e.selectionManager.setFocusedKey(n),e.selectionManager.selectionMode===`none`&&v(`keyboard`)}}else i!=null&&e.selectionManager.focusedKey===i&&a&&t.type===`item`&&t.dropPosition!==`on`&&o.has(e.collection.getItem(i)?.parentKey)?(e.selectionManager.setFocusedKey(e.collection.getItem(i)?.parentKey??null),v(`keyboard`)):e.selectionManager.focusedKey===i&&t.type===`item`&&t.dropPosition===`on`&&e.collection.getItem(t.key)!=null?(e.selectionManager.setFocusedKey(t.key),v(`keyboard`)):e.selectionManager.focusedKey!=null&&!e.selectionManager.isSelected(e.selectionManager.focusedKey)&&v(`keyboard`);e.selectionManager.setFocused(!0)}},[r]),l=(0,N.useCallback)((e,t)=>{let{state:a}=r;s.current={timeout:void 0,focusedKey:a.selectionManager.focusedKey,collection:a.collection,selectedKeys:a.selectionManager.selectedKeys,draggingKeys:T.draggingKeys,isInternal:E(n),target:t},(r.props.onDrop||i)({type:`drop`,x:e.x,y:e.y,target:t,items:e.items,dropOperation:e.dropOperation}),s.current.timeout=setTimeout(()=>{c(),s.current=null},50)},[r,i,n,c]);(0,N.useEffect)(()=>()=>{s.current&&clearTimeout(s.current.timeout)},[]),f(()=>{s.current&&t.collection!==s.current.collection&&c()});let{direction:u}=me();(0,N.useEffect)(()=>{if(!n.current)return;let e=(e,t=!0,n=!1)=>{if(!e)return{type:`root`};let{keyboardDelegate:i}=r.props,a;a=e?.type===`item`?n?i.getKeyRightOf?.call(i,e.key):i.getKeyBelow?.call(i,e.key):n&&u===`rtl`?i.getLastKey?.call(i):i.getFirstKey?.call(i);let o=n&&u===`rtl`?gt:ht,s=o[0];if(e.type===`item`){let t=n&&u===`rtl`?r.state.collection.getKeyBefore(e.key):r.state.collection.getKeyAfter(e.key);if(a==null||a===t){let t=o.indexOf(e.dropPosition),n=o[t+1];if(t<o.length-1&&(n!==o[2]||a==null))return{type:`item`,key:e.key,dropPosition:n};e.dropPosition===o[2]&&(s=`on`)}else s=e.dropPosition}return a==null?t?{type:`root`}:null:{type:`item`,key:a,dropPosition:s}},t=(e,t=!0,n=!1)=>{let{keyboardDelegate:i}=r.props,a;a=e?.type===`item`?n?i.getKeyLeftOf?.call(i,e.key):i.getKeyAbove?.call(i,e.key):n&&u===`rtl`?i.getFirstKey?.call(i):i.getLastKey?.call(i);let o=n&&u===`rtl`?gt:ht,s=!e||e.type===`root`?o[2]:`on`;if(e?.type===`item`){let t=n&&u===`rtl`?r.state.collection.getKeyAfter(e.key):r.state.collection.getKeyBefore(e.key);if(a==null||a===t){let t=o.indexOf(e.dropPosition),n=o[t-1];if(t>0&&n!==o[2])return{type:`item`,key:e.key,dropPosition:n};e.dropPosition===o[0]&&(s=`on`)}else s=e.dropPosition}return a==null?t?{type:`root`}:null:{type:`item`,key:a,dropPosition:s}},i=(e,t,i,a,o=!0)=>{let s=0,c,{draggingKeys:l}=T,u=E(n);do{let n=a(e,o);if(!n)return null;e=n,c=r.state.getDropOperation({target:n,types:t,allowedOperations:i,isInternal:u,draggingKeys:l}),e.type===`root`&&s++}while(c===`cancel`&&!r.state.isDropTarget(e)&&s<2);return c===`cancel`?null:e};return Fe({element:n.current,preventFocusOnDrop:!0,getDropOperation(t,a){if(r.state.target){let{draggingKeys:e}=T,i=E(n);return r.state.getDropOperation({target:r.state.target,types:t,allowedOperations:a,isInternal:i,draggingKeys:e})}return i(null,t,a,e)?`move`:`cancel`},onDropEnter(a,o){let s=De(o.items),c=r.state.selectionManager,l=null;w(n);let u=c.focusedKey,d=`after`,f=u==null?null:r.state.collection.getItem(u);if(f?.type===`cell`&&(u=f.parentKey),u!=null&&c.isSelected(u)&&(c.selectedKeys.size>1&&c.firstSelectedKey===u?d=`before`:u=c.lastSelectedKey),u!=null){l={type:`item`,key:u,dropPosition:d};let{draggingKeys:a}=T,c=E(n);r.state.getDropOperation({target:l,types:s,allowedOperations:o.allowedDropOperations,isInternal:c,draggingKeys:a})===`cancel`&&(l=i(l,s,o.allowedDropOperations,e,!1)??i(l,s,o.allowedDropOperations,t,!1))}l||=i(null,s,o.allowedDropOperations,e),r.state.setTarget(l)},onDropExit(){w(void 0),r.state.setTarget(null)},onDropTargetEnter(e){r.state.setTarget(e)},onDropActivate(e){r.state.target?.type===`item`&&r.state.target?.dropPosition===`on`&&typeof r.props.onDropActivate==`function`&&r.props.onDropActivate({type:`dropactivate`,x:e.x,y:e.y,target:r.state.target})},onDrop(e,t){w(n),r.state.target&&l(e,t||r.state.target)},onKeyDown(a,o){let{keyboardDelegate:s}=r.props,c=De(o.items);switch(a.key){case`ArrowDown`:if(s.getKeyBelow){let t=i(r.state.target,c,o.allowedDropOperations,e);r.state.setTarget(t)}break;case`ArrowUp`:if(s.getKeyAbove){let e=i(r.state.target,c,o.allowedDropOperations,t);r.state.setTarget(e)}break;case`ArrowLeft`:if(s.getKeyLeftOf){let e=i(r.state.target,c,o.allowedDropOperations,(e,n)=>t(e,n,!0));r.state.setTarget(e)}break;case`ArrowRight`:if(s.getKeyRightOf){let t=i(r.state.target,c,o.allowedDropOperations,(t,n)=>e(t,n,!0));r.state.setTarget(t)}break;case`Home`:if(s.getFirstKey){let t=i(null,c,o.allowedDropOperations,e);r.state.setTarget(t)}break;case`End`:if(s.getLastKey){let e=i(null,c,o.allowedDropOperations,t);r.state.setTarget(e)}break;case`PageDown`:if(s.getKeyPageBelow){let a=r.state.target;if(!a)a=i(null,c,o.allowedDropOperations,e);else{let l=s.getFirstKey?.call(s);a.type===`item`&&(l=a.key);let u=null;l!=null&&(u=s.getKeyPageBelow(l));let d=a.type===`item`?a.dropPosition:`after`;if((u==null||a.type===`item`&&a.key===s.getLastKey?.call(s))&&(u=s.getLastKey?.call(s)??null,d=`after`),u==null)break;a={type:`item`,key:u,dropPosition:d};let{draggingCollectionRef:f,draggingKeys:p}=T,m=f?.current===n?.current;r.state.getDropOperation({target:a,types:c,allowedOperations:o.allowedDropOperations,isInternal:m,draggingKeys:p})===`cancel`&&(a=i(a,c,o.allowedDropOperations,e,!1)??i(a,c,o.allowedDropOperations,t,!1))}r.state.setTarget(a??r.state.target)}break;case`PageUp`:{if(!s.getKeyPageAbove)break;let a=r.state.target;if(!a)a=i(null,c,o.allowedDropOperations,t);else if(a.type===`item`){if(a.key===s.getFirstKey?.call(s))a={type:`root`};else{let e=s.getKeyPageAbove(a.key),t=a.dropPosition;if(e??(e=s.getFirstKey?.call(s),t=`before`),e==null)break;a={type:`item`,key:e,dropPosition:t}}let{draggingKeys:l}=T,u=E(n);r.state.getDropOperation({target:a,types:c,allowedOperations:o.allowedDropOperations,isInternal:u,draggingKeys:l})===`cancel`&&(a=i(a,c,o.allowedDropOperations,t,!1)??i(a,c,o.allowedDropOperations,e,!1))}r.state.setTarget(a??r.state.target);break}}}})},[r,n,l,u]);let p=d();return Oe.set(t,{id:p,ref:n}),{collectionProps:g(o,{id:p,"aria-describedby":null})}}var N,ht,gt;function _t(){return(_t=e((()=>{S(),D(),pt(),Ue(),N=a(),h(),m(),p(),ne(),pe(),ht=[`before`,`on`,`after`],gt=[`after`,`on`,`before`]})))()}function vt(e,t,n){let{dropProps:r}=Ke(),i=Ze(t);(0,yt.useEffect)(()=>{if(n.current)return Ye({element:n.current,target:e.target,getDropOperation(n,r){let{draggingKeys:a}=T,o=E(i);return t.getDropOperation({target:e.target,types:n,allowedOperations:r,isInternal:o,draggingKeys:a})}})},[n,e.target,t,i]);let a=Pe(),{draggingKeys:o}=T,s=E(i),c=a&&t.getDropOperation({target:e.target,types:De(a.dragTarget.items),allowedOperations:a.dragTarget.allowedDropOperations,isInternal:s,draggingKeys:o})!==`cancel`,l=t.isDropTarget(e.target);return(0,yt.useEffect)(()=>{a&&l&&n.current&&n.current.focus()},[l,a,n]),{dropProps:{...r,"aria-hidden":!a||c?void 0:`true`},isDropTarget:l}}var yt;function bt(){return(bt=e((()=>{D(),S(),Re(),yt=a()})))()}function xt(e){return e&&e.__esModule?e.default:e}function St(e,t,n){let{target:r}=e,{collection:i}=t,a=he(xt(Ne),`@react-aria/dnd`),o=Pe(),{dropProps:s}=vt(e,t,n),c=d(),l=e=>e==null?``:i.getTextValue?.call(i,e)??i.getItem(e)?.textValue??``,u=``,f;if(r.type===`root`)u=a.format(`dropOnRoot`),f=`${c} ${Ge(t)}`;else if(r.dropPosition===`on`)u=a.format(`dropOnItem`,{itemText:l(r.key)});else{let e,t;e=i.getFirstKey()===r.key&&r.dropPosition===`before`?null:r.dropPosition===`before`?i.getKeyBefore(r.key):r.key,t=i.getLastKey()===r.key&&r.dropPosition===`after`?null:r.dropPosition===`after`?i.getKeyAfter(r.key):r.key,e&&t?u=a.format(`insertBetween`,{beforeItemText:l(e),afterItemText:l(t)}):e?u=a.format(`insertAfter`,{itemText:l(e)}):t&&(u=a.format(`insertBefore`,{itemText:l(t)}))}let p=t.isDropTarget(r),m=o?s[`aria-hidden`]:`true`;return{dropIndicatorProps:{...s,id:c,"aria-roledescription":a.format(`dropIndicator`),"aria-label":u,"aria-labelledby":f,"aria-hidden":m,tabIndex:-1},isDropTarget:p,isHidden:!p&&!!m}}function Ct(){return(Ct=e((()=>{D(),S(),We(),bt(),m(),ge()})))()}function wt(e){return e&&e.__esModule?e.default:e}function Tt(e,t){let n=he(wt(Ne),`@react-aria/dnd`),r=t.isDisabled||t.selectionManager.isDisabled(e.key),{dragProps:i,dragButtonProps:a}=lt({getItems(){return t.getItems(e.key)},preview:t.preview,getAllowedDropOperations:t.getAllowedDropOperations,hasDragButton:e.hasDragButton,onDragStart(n){t.startDrag(e.key,n),Qe(t.draggingKeys)},onDragMove(e){t.moveDrag(e)},onDragEnd(e){let{dropOperation:n}=e,r=n!==`cancel`&&E();t.endDrag({...e,keys:t.draggingKeys,isInternal:r}),Xe()}}),o=t.collection.getItem(e.key),s=t.getKeysForDrag(e.key).size,c=s>1&&t.selectionManager.isSelected(e.key),l,u,d=He();if(!e.hasDragButton&&t.selectionManager.selectionMode!==`none`){let t=Et[d][c?`selected`:`notSelected`];e.hasAction&&d===`keyboard`&&(t+=`Alt`),u=c?n.format(t,{count:s}):n.format(t),delete i.onClick}else if(c)l=n.format(`dragSelectedItems`,{count:s});else{var f;let r=(f=t.collection).getTextValue?.call(f,e.key)??o?.textValue??``;l=n.format(`dragItem`,{itemText:r})}let p=fe(u);if(u&&Object.assign(i,p),!e.hasDragButton&&e.hasAction){let{onKeyDownCapture:e,onKeyUpCapture:t}=i;d===`touch`&&delete i[`aria-describedby`],i.onKeyDownCapture=t=>{t.altKey&&e?.(t)},i.onKeyUpCapture=e=>{e.altKey&&t?.(e)}}return{dragProps:r?{}:i,dragButtonProps:{...a,isDisabled:r,"aria-label":l}}}var Et;function Dt(){return(Dt=e((()=>{S(),We(),dt(),de(),ge(),Et={keyboard:{selected:`dragSelectedKeyboard`,notSelected:`dragDescriptionKeyboard`},touch:{selected:`dragSelectedLongPress`,notSelected:`dragDescriptionLongPress`},virtual:{selected:`dragDescriptionVirtual`,notSelected:`dragDescriptionVirtual`}}})))()}function Ot(e,t,n){let{draggingCollectionRef:r}=T;t.draggingKeys.size>0&&r?.current!==n.current&&Ae(n)}function kt(){return(kt=e((()=>{S()})))()}var At,P,jt;function Mt(){return(Mt=e((()=>{At=r(),P=t(a(),1),jt=P.forwardRef(function(e,t){let n=e.children,[r,i]=(0,P.useState)(null),a=(0,P.useRef)(null),o=(0,P.useRef)(void 0);return(0,P.useImperativeHandle)(t,()=>(e,t)=>{(0,At.flushSync)(()=>{i(n(e))}),t(a.current),o.current=requestAnimationFrame(()=>{i(null)})},[n]),(0,P.useEffect)(()=>()=>{o.current&&cancelAnimationFrame(o.current)},[]),r?P.createElement(`div`,{style:{zIndex:-100,position:`absolute`,top:0,left:-1e5},ref:a},r):null})})))()}var Nt;function Pt(){return(Pt=e((()=>{Nt=class{getPrimaryStart(e){return this.orientation===`horizontal`?e.left:e.top}getPrimaryEnd(e){return this.orientation===`horizontal`?e.right:e.bottom}getSecondaryStart(e){return this.orientation===`horizontal`?e.top:e.left}getSecondaryEnd(e){return this.orientation===`horizontal`?e.bottom:e.right}getFlowStart(e){return this.layout===`stack`?this.getPrimaryStart(e):this.getSecondaryStart(e)}getFlowEnd(e){return this.layout===`stack`?this.getPrimaryEnd(e):this.getSecondaryEnd(e)}getFlowSize(e){return this.getFlowEnd(e)-this.getFlowStart(e)}getDropTargetFromPoint(e,t,n){if(this.collection[Symbol.iterator]().next().done||!this.ref.current)return{type:`root`};let r=this.ref.current.getBoundingClientRect(),i=this.orientation===`horizontal`?e:t,a=this.orientation===`horizontal`?t:e;i+=this.getPrimaryStart(r),a+=this.getSecondaryStart(r);let o=this.layout===`stack`?i:a,s=this.orientation===`horizontal`&&this.direction===`rtl`,c=this.layout===`grid`&&this.orientation===`vertical`&&this.direction===`rtl`,l=this.layout===`stack`?s:c,u=this.ref.current?.dataset.collection,d=this.ref.current.querySelectorAll(u?`[data-collection="${CSS.escape(u)}"]`:`[data-key]`),f=new Map;for(let e of d)e instanceof HTMLElement&&e.dataset.key!=null&&f.set(e.dataset.key,e);let p=[...this.collection].filter(e=>e.type===`item`),m=0,h=p.length;for(;m<h;){let e=Math.floor((m+h)/2),t=p[e],r=f.get(String(t.key));if(!r)break;let u=r.getBoundingClientRect(),d=t=>{t?m=e+1:h=e};if(i<this.getPrimaryStart(u))d(s);else if(i>this.getPrimaryEnd(u))d(!s);else if(a<this.getSecondaryStart(u))d(c);else if(a>this.getSecondaryEnd(u))d(!c);else{let e={type:`item`,key:t.key,dropPosition:`on`};if(n(e))o<=this.getFlowStart(u)+5&&n({...e,dropPosition:`before`})?e.dropPosition=l?`after`:`before`:o>=this.getFlowEnd(u)-5&&n({...e,dropPosition:`after`})&&(e.dropPosition=l?`before`:`after`);else{let t=this.getFlowStart(u)+this.getFlowSize(u)/2;o<=t&&n({...e,dropPosition:`before`})?e.dropPosition=l?`after`:`before`:o>=t&&n({...e,dropPosition:`after`})&&(e.dropPosition=l?`before`:`after`)}return e}}let g=p[Math.min(m,p.length-1)];return r=f.get(String(g.key))?.getBoundingClientRect(),r&&(i<this.getPrimaryStart(r)||Math.abs(o-this.getFlowStart(r))<Math.abs(o-this.getFlowEnd(r)))?{type:`item`,key:g.key,dropPosition:l?`after`:`before`}:{type:`item`,key:g.key,dropPosition:l?`before`:`after`}}constructor(e,t,n){this.collection=e,this.ref=t,this.layout=n?.layout||`stack`,this.orientation=n?.orientation||`vertical`,this.direction=n?.direction||`ltr`}}})))()}function Ft(e){return{dragAndDropHooks:(0,It.useMemo)(()=>{let{onDrop:t,onInsert:n,onItemDrop:r,onReorder:i,onRootDrop:a,getItems:o,renderDragPreview:s,renderDropIndicator:c,dropTargetDelegate:l}=e,u=!!o,d=!!(t||n||r||i||a),f={};return u&&(f.useDraggableCollectionState=function(t){return nt({...t,...e})},f.useDraggableCollection=Ot,f.useDraggableItem=Tt,f.DragPreview=jt,f.renderDragPreview=s),(u||d)&&(f.isVirtualDragging=qe),d&&(f.useDroppableCollectionState=function(t){return it({...t,...e})},f.useDroppableItem=vt,f.useDroppableCollection=function(t,n,r){return mt({...t,...e},n,r)},f.useDropIndicator=St,f.renderDropIndicator=c,f.dropTargetDelegate=l,f.ListDropTargetDelegate=Nt),f},[e])}}var It;function Lt(){return(Lt=e((()=>{It=a(),Mt(),D(),Pt(),kt(),Dt(),Ct(),_t(),bt(),rt(),st()})))()}var Rt,F,zt,I,Bt,Vt,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,Ht,$,Ut;function Wt(){return(Wt=e((()=>{u(),c(),Rt=a(),we(),o(),xe(),Se(),_e(),tt(),$e(),Te(),ye(),Lt(),F=s(),n(),{expect:zt,fn:I,waitFor:Bt}=__STORYBOOK_MODULE_TEST__,Vt=[`charizard`,`blastoise`,`venusaur`,`pikachu`],L=l.meta({title:`Content/Table/Table`,component:b,args:{onSelectionChange:I()},subcomponents:{"Table.Header":b.Header,"Table.Column":b.Column,"Table.Body":b.Body,"Table.Row":b.Row,"Table.Cell":b.Cell,"Table.Bottom":b.Bottom},parameters:{cssprops:{table:i}},argTypes:{allowsExpandableRows:{table:{disable:!0}},...x,defaultSelectedKeys:{...x.defaultSelectedKeys,options:Vt},selectedKeys:{...x.selectedKeys,options:Vt},disabledKeys:{...x.disabledKeys,options:Vt},disallowEmptySelection:{control:`boolean`,description:`Whether the selection can be emptied once a row is selected.`,table:{category:`Selection`}},isSticky:{control:`boolean`},hasBottom:{description:`Whether the table has a bottom content`,control:`boolean`},children:{control:!1},sortDescriptor:{description:`The current sort descriptor, if any`},onCellAction:{description:`Fires when the user interacts with a cell`,table:{category:`Events`}},onRowAction:{description:`Fires when the user interacts with a row`,table:{category:`Events`}},onSortChange:{description:`Fires when the user changes the sort descriptor`,table:{category:`Events`}},onSearchChange:{description:`Fires when the user changes search descriptor`,table:{category:`Events`}},striped:{description:`Whether the table should have striped rows`,control:`select`,options:[`even`,`odd`]},sortVisibility:{control:`select`,options:[`always`,`selected`]}}}),R=L.story({render:e=>(0,F.jsxs)(b,{...e,children:[(0,F.jsxs)(b.Header,{children:[(0,F.jsx)(b.Column,{isRowHeader:!0,children:`Name`}),(0,F.jsx)(b.Column,{children:`Type`}),(0,F.jsx)(b.Column,{children:`Level`})]}),(0,F.jsxs)(b.Body,{children:[(0,F.jsxs)(b.Row,{id:`charizard`,children:[(0,F.jsx)(b.Cell,{children:`Charizard`}),(0,F.jsx)(b.Cell,{children:`Fire, Flying`}),(0,F.jsx)(b.Cell,{children:`67`})]}),(0,F.jsxs)(b.Row,{id:`blastoise`,children:[(0,F.jsx)(b.Cell,{children:`Blastoise`}),(0,F.jsx)(b.Cell,{children:`Water`}),(0,F.jsx)(b.Cell,{children:`56`})]}),(0,F.jsxs)(b.Row,{id:`venusaur`,children:[(0,F.jsx)(b.Cell,{children:`Venusaur`}),(0,F.jsx)(b.Cell,{children:`Grass, Poison`}),(0,F.jsx)(b.Cell,{children:`83`})]}),(0,F.jsxs)(b.Row,{id:`pikachu`,children:[(0,F.jsx)(b.Cell,{children:`Pikachu`}),(0,F.jsx)(b.Cell,{children:`Electric`}),(0,F.jsx)(b.Cell,{children:`100`})]})]})]}),args:{"aria-label":`Pokemon`,onCellAction:I(),onRowAction:I(),onSortChange:I(),onSearchChange:I()}}),z=L.story({render:e=>(0,F.jsxs)(b,{...e,children:[(0,F.jsxs)(b.Header,{children:[(0,F.jsxs)(b.Column,{title:`Basic Info`,showDivider:!0,children:[(0,F.jsx)(b.Column,{id:`name`,isRowHeader:!0,children:`Name`}),(0,F.jsx)(b.Column,{id:`type`,showDivider:!0,children:`Type`})]}),(0,F.jsxs)(b.Column,{title:`Stats`,children:[(0,F.jsx)(b.Column,{id:`hp`,showDivider:!0,children:`HP`}),(0,F.jsx)(b.Column,{id:`attack`,showDivider:!0,children:`Attack`}),(0,F.jsx)(b.Column,{id:`defense`,children:`Defense`})]})]}),(0,F.jsxs)(b.Body,{children:[(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Charizard`}),(0,F.jsx)(b.Cell,{children:`Fire, Flying`}),(0,F.jsx)(b.Cell,{children:`78`}),(0,F.jsx)(b.Cell,{children:`84`}),(0,F.jsx)(b.Cell,{children:`78`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Blastoise`}),(0,F.jsx)(b.Cell,{children:`Water`}),(0,F.jsx)(b.Cell,{children:`79`}),(0,F.jsx)(b.Cell,{children:`83`}),(0,F.jsx)(b.Cell,{children:`100`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Venusaur`}),(0,F.jsx)(b.Cell,{children:`Grass, Poison`}),(0,F.jsx)(b.Cell,{children:`80`}),(0,F.jsx)(b.Cell,{children:`82`}),(0,F.jsx)(b.Cell,{children:`83`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Pikachu`}),(0,F.jsx)(b.Cell,{children:`Electric`}),(0,F.jsx)(b.Cell,{children:`35`}),(0,F.jsx)(b.Cell,{children:`55`}),(0,F.jsx)(b.Cell,{children:`40`})]})]})]}),args:{"aria-label":`Pokemon stats`}}),B=L.story({...R.input,args:{...R.input.args,selectionMode:`multiple`}}),V=L.story({...R.input,args:{...R.input.args,selectionMode:`single`}}),H=L.story({render:e=>{let[t,n]=(0,Rt.useState)({column:`name`,direction:`descending`}),r=[{name:`Charizard`,type:`Fire, Flying`,level:`67`},{name:`Blastoise`,type:`Water`,level:`56`},{name:`Venusaur`,type:`Grass, Poison`,level:`83`},{name:`Pikachu`,type:`Electric`,level:`100`}].sort((e,n)=>{let r=t.column,i=e[r].localeCompare(n[r],void 0,{numeric:!0});return t.direction===`descending`?-i:i});return(0,F.jsxs)(b,{...e,sortDescriptor:t,onSortChange:n,children:[(0,F.jsxs)(b.Header,{children:[(0,F.jsx)(b.Column,{id:`name`,isRowHeader:!0,allowsSorting:!0,children:`Name`}),(0,F.jsx)(b.Column,{id:`type`,allowsSorting:!0,children:`Type`}),(0,F.jsx)(b.Column,{id:`level`,allowsSorting:!0,children:`Level`})]}),(0,F.jsx)(b.Body,{items:r,children:e=>(0,F.jsxs)(b.Row,{id:e.name,children:[(0,F.jsx)(b.Cell,{children:e.name}),(0,F.jsx)(b.Cell,{children:e.type}),(0,F.jsx)(b.Cell,{children:e.level})]})})]})},args:{"aria-label":`Sortable Pokemon`}}),U=L.story({render:e=>{let[t,n]=(0,Rt.useState)({column:`name`,search:`Chariz`}),r=[{name:`Charizard`,type:`Fire, Flying`,level:`67`},{name:`Blastoise`,type:`Water`,level:`56`},{name:`Venusaur`,type:`Grass, Poison`,level:`83`},{name:`Pikachu`,type:`Electric`,level:`100`}].filter(e=>!t.search||!t.column||e[t.column].toLowerCase().includes(t.search.toLowerCase()));return(0,F.jsxs)(b,{searchDescriptor:t,onSearchChange:n,...e,children:[(0,F.jsxs)(b.Header,{children:[(0,F.jsx)(b.Column,{id:`name`,allowsSearching:!0,isRowHeader:!0,children:`Name`}),(0,F.jsx)(b.Column,{id:`type`,allowsSearching:!0,width:200,children:`Type`}),(0,F.jsx)(b.Column,{id:`level`,width:100,children:`Level`})]}),(0,F.jsx)(b.Body,{items:r,children:e=>(0,F.jsxs)(b.Row,{id:e.name,children:[(0,F.jsx)(b.Cell,{children:e.name}),(0,F.jsx)(b.Cell,{children:e.type}),(0,F.jsx)(b.Cell,{children:e.level})]})})]})},args:{"aria-label":`Table with searching`}}),W=L.story({render:e=>(0,F.jsxs)(b,{...e,children:[(0,F.jsxs)(b.Header,{children:[(0,F.jsx)(b.Column,{id:`name`,isRowHeader:!0,allowsSorting:!0,children:`Name`}),(0,F.jsx)(b.Column,{id:`type`,allowsSorting:!0,children:`Type`}),(0,F.jsx)(b.Column,{id:`level`,allowsSorting:!0,children:`Level`})]}),(0,F.jsxs)(b.Body,{children:[(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Charizard`}),(0,F.jsx)(b.Cell,{children:`Fire, Flying`}),(0,F.jsx)(b.Cell,{children:`67`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Blastoise`}),(0,F.jsx)(b.Cell,{children:`Water`}),(0,F.jsx)(b.Cell,{children:`56`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Venusaur`}),(0,F.jsx)(b.Cell,{children:`Grass, Poison`}),(0,F.jsx)(b.Cell,{children:`83`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Pikachu`}),(0,F.jsx)(b.Cell,{children:`Electric`}),(0,F.jsx)(b.Cell,{children:`100`})]})]})]}),args:{"aria-label":`Pokemon`,sortDescriptor:{column:`name`,direction:`descending`},sortVisibility:`always`,icons:{searchClose:`close`,searchOpen:`search`,sortAscending:`arrow_upward`,sortDescending:`arrow_downward`,sortNeutral:`sort`}}}),G=L.story({render:e=>(0,F.jsxs)(b,{...e,children:[(0,F.jsxs)(b.Header,{children:[(0,F.jsx)(b.Column,{isRowHeader:!0,children:`Name`}),(0,F.jsx)(b.Column,{children:`Type`}),(0,F.jsx)(b.Column,{children:`Level`})]}),(0,F.jsx)(b.Body,{isLoading:!0,loadingRows:8})]}),args:{"aria-label":`Pokemon`}}),K=L.story({render:e=>(0,F.jsxs)(b,{...e,children:[(0,F.jsxs)(b.Header,{children:[(0,F.jsx)(b.Column,{isRowHeader:!0,children:`Name`}),(0,F.jsx)(b.Column,{children:`Type`}),(0,F.jsx)(b.Column,{children:`Level`})]}),(0,F.jsx)(b.Body,{renderEmpty:(0,F.jsx)(y,{$justify:`center`,children:`There are no rows available!`})})]}),args:{"aria-label":`Empty table`}}),q=L.story({render:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(b,{...e,children:[(0,F.jsxs)(b.Header,{children:[(0,F.jsx)(b.Column,{isRowHeader:!0,children:`Name`}),(0,F.jsx)(b.Column,{children:`Type`}),(0,F.jsx)(b.Column,{children:`Level`})]}),(0,F.jsxs)(b.Body,{children:[(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Charizard`}),(0,F.jsx)(b.Cell,{children:`Fire, Flying`}),(0,F.jsx)(b.Cell,{children:`67`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Blastoise`}),(0,F.jsx)(b.Cell,{children:`Water`}),(0,F.jsx)(b.Cell,{children:`56`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Venusaur`}),(0,F.jsx)(b.Cell,{children:`Grass, Poison`}),(0,F.jsx)(b.Cell,{children:`83`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Pikachu`}),(0,F.jsx)(b.Cell,{children:`Electric`}),(0,F.jsx)(b.Cell,{children:`100`})]})]})]}),(0,F.jsx)(b.Bottom,{children:(0,F.jsx)(y,{$align:`center`,$height:`100%`,$pl:`var(--table-padding-horz)`,children:(0,F.jsxs)(Ce,{variant:`secondary`,children:[(0,F.jsx)(ve,{icon:`add`}),`Add Pokemon`]})})})]}),args:{"aria-label":`Pokemon`,hasBottom:!0}}),J=L.story({render:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(b,{...e,children:[(0,F.jsxs)(b.Header,{children:[(0,F.jsx)(b.Column,{isRowHeader:!0,children:`Name`}),(0,F.jsx)(b.Column,{children:`Type`}),(0,F.jsx)(b.Column,{children:`Level`})]}),(0,F.jsxs)(b.Body,{children:[(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Charizard`}),(0,F.jsx)(b.Cell,{children:`Fire, Flying`}),(0,F.jsx)(b.Cell,{children:`67`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Blastoise`}),(0,F.jsx)(b.Cell,{children:`Water`}),(0,F.jsx)(b.Cell,{children:`56`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Venusaur`}),(0,F.jsx)(b.Cell,{children:`Grass, Poison`}),(0,F.jsx)(b.Cell,{children:`83`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Pikachu`}),(0,F.jsx)(b.Cell,{children:`Electric`}),(0,F.jsx)(b.Cell,{children:`100`})]})]})]}),(0,F.jsx)(b.Bottom,{children:(0,F.jsx)(y,{$align:`center`,$justify:`end`,$height:`100%`,$pr:`var(--table-padding-horz)`,children:(0,F.jsx)(O,{children:(0,F.jsxs)(y,{$align:`center`,children:[(0,F.jsx)(O.FirstPage,{}),(0,F.jsx)(O.PrevPage,{}),(0,F.jsx)(O.CurrentPage,{}),(0,F.jsx)(O.NextPage,{}),(0,F.jsx)(O.LastPage,{})]})})})})]}),args:{"aria-label":`Pokemon`,hasBottom:!0}}),Y=L.story({decorators:[e=>(0,F.jsx)(`div`,{style:{width:`800px`,overflow:`auto`},children:(0,F.jsx)(e,{})})],render:e=>(0,F.jsxs)(b,{...e,children:[(0,F.jsxs)(b.Header,{children:[(0,F.jsx)(b.Column,{isRowHeader:!0,showDivider:!0,width:100,children:`Name`}),(0,F.jsx)(b.Column,{children:`Type`}),(0,F.jsx)(b.Column,{children:`Level`}),(0,F.jsx)(b.Column,{children:`HP`}),(0,F.jsx)(b.Column,{children:`Attack`}),(0,F.jsx)(b.Column,{children:`Defense`})]}),(0,F.jsxs)(b.Body,{children:[(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Charizard`}),(0,F.jsx)(b.Cell,{children:`Fire, Flying`}),(0,F.jsx)(b.Cell,{children:`67`}),(0,F.jsx)(b.Cell,{children:`78`}),(0,F.jsx)(b.Cell,{children:`84`}),(0,F.jsx)(b.Cell,{children:`78`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Blastoise`}),(0,F.jsx)(b.Cell,{children:`Water`}),(0,F.jsx)(b.Cell,{children:`56`}),(0,F.jsx)(b.Cell,{children:`79`}),(0,F.jsx)(b.Cell,{children:`83`}),(0,F.jsx)(b.Cell,{children:`100`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Venusaur`}),(0,F.jsx)(b.Cell,{children:`Grass, Poison`}),(0,F.jsx)(b.Cell,{children:`83`}),(0,F.jsx)(b.Cell,{children:`80`}),(0,F.jsx)(b.Cell,{children:`82`}),(0,F.jsx)(b.Cell,{children:`83`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Pikachu`}),(0,F.jsx)(b.Cell,{children:`Electric`}),(0,F.jsx)(b.Cell,{children:`100`}),(0,F.jsx)(b.Cell,{children:`35`}),(0,F.jsx)(b.Cell,{children:`55`}),(0,F.jsx)(b.Cell,{children:`40`})]})]})]}),args:{"aria-label":`Pokemon`,isSticky:!0,style:{width:`1000px`}}}),X=L.story({...R.input,args:{...R.input.args,striped:`odd`}}),Z=L.story({render:e=>(0,F.jsxs)(b,{...e,children:[(0,F.jsxs)(b.Header,{children:[(0,F.jsx)(b.Column,{isRowHeader:!0,children:`Name`}),(0,F.jsx)(b.Column,{align:`right`,children:`Type`}),(0,F.jsx)(b.Column,{align:`right`,children:`Level`})]}),(0,F.jsxs)(b.Body,{children:[(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Charizard`}),(0,F.jsx)(b.Cell,{children:`Fire, Flying`}),(0,F.jsx)(b.Cell,{children:`67`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Blastoise`}),(0,F.jsx)(b.Cell,{children:`Water`}),(0,F.jsx)(b.Cell,{children:`56`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Venusaur`}),(0,F.jsx)(b.Cell,{children:`Grass, Poison`}),(0,F.jsx)(b.Cell,{children:`83`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Pikachu`}),(0,F.jsx)(b.Cell,{children:`Electric`}),(0,F.jsx)(b.Cell,{children:`100`})]})]})]}),args:{"aria-label":`Pokemon`}}),Q=L.story({render:e=>(0,F.jsxs)(b,{...e,children:[(0,F.jsxs)(b.Header,{children:[(0,F.jsx)(b.Column,{isRowHeader:!0,children:(0,F.jsx)(et,{$transform:`uppercase`,children:`Name`})}),(0,F.jsx)(b.Column,{children:(0,F.jsx)(et,{$transform:`uppercase`,children:`Type`})}),(0,F.jsx)(b.Column,{children:(0,F.jsx)(et,{$transform:`uppercase`,children:`Level`})})]}),(0,F.jsxs)(b.Body,{children:[(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Charizard`}),(0,F.jsx)(b.Cell,{children:`Fire, Flying`}),(0,F.jsx)(b.Cell,{children:`67`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Blastoise`}),(0,F.jsx)(b.Cell,{children:`Water`}),(0,F.jsx)(b.Cell,{children:`56`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Venusaur`}),(0,F.jsx)(b.Cell,{children:`Grass, Poison`}),(0,F.jsx)(b.Cell,{children:`83`})]}),(0,F.jsxs)(b.Row,{children:[(0,F.jsx)(b.Cell,{children:`Pikachu`}),(0,F.jsx)(b.Cell,{children:`Electric`}),(0,F.jsx)(b.Cell,{children:`100`})]})]})]}),args:{"aria-label":`Pokemon`}}),Ht=[{id:`charizard`,name:`Charizard`,type:`Fire, Flying`},{id:`blastoise`,name:`Blastoise`,type:`Water`},{id:`venusaur`,name:`Venusaur`,type:`Grass, Poison`},{id:`pikachu`,name:`Pikachu`,type:`Electric`}],$=L.story({render:function(e){let[t,n]=(0,Rt.useState)(Ht),{dragAndDropHooks:r}=Ft({getItems:e=>[...e].map(e=>({"text/plain":String(e)})),onReorder:e=>{n(t=>{let n=t.findIndex(t=>t.id===e.target.key),r=e.target.dropPosition===`before`?n:n+1,i=t=>e.keys.has(t.id),a=t.filter(i),o=t.filter(e=>!i(e)),s=t.slice(0,r).filter(e=>!i(e)).length;return[...o.slice(0,s),...a,...o.slice(s)]})}});return(0,F.jsxs)(b,{...e,"aria-label":`Reorderable Pokémon`,dragAndDropHooks:r,children:[(0,F.jsxs)(b.Header,{children:[(0,F.jsx)(b.Column,{id:`drag`,width:56,"aria-label":`Order`,children:``}),(0,F.jsx)(b.Column,{id:`name`,isRowHeader:!0,children:`Name`}),(0,F.jsx)(b.Column,{id:`type`,children:`Type`})]}),(0,F.jsx)(b.Body,{items:t,children:e=>(0,F.jsxs)(b.Row,{id:e.id,children:[(0,F.jsx)(b.Cell,{children:(0,F.jsx)(be,{slot:`drag`,icon:`drag_indicator`,"aria-label":`Drag ${e.name}`})}),(0,F.jsx)(b.Cell,{children:e.name}),(0,F.jsx)(b.Cell,{children:e.type})]})})]})},play:async({canvas:e,userEvent:t})=>{let n=()=>e.getAllByRole(`rowheader`).map(e=>e.textContent);e.getByRole(`row`,{name:/Charizard/}).focus(),await t.keyboard(`{ArrowRight}`),await zt(e.getByRole(`button`,{name:`Drag Charizard`})).toHaveFocus(),await t.keyboard(`{Enter}`),(await e.findByRole(`button`,{name:`Insert between Blastoise and Venusaur`})).focus(),await t.keyboard(`{Enter}`),await Bt(()=>zt(n()).toEqual([`Blastoise`,`Charizard`,`Venusaur`,`Pikachu`]))}}),Ut=[`Primary`,`NestedColumns`,`MultipleSelection`,`SingleSelection`,`SortableHeaders`,`SearchableColumns`,`CustomizeIcons`,`LoadingState`,`RenderEmptyTable`,`WithTableBottom`,`WithPagination`,`StickyRowHeader`,`WithStripedRows`,`WithRightAlignedColumns`,`UpperCaseColumnHeaders`,`ReorderableRows`],R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column isRowHeader>Name</Table.Column>
        <Table.Column>Type</Table.Column>
        <Table.Column>Level</Table.Column>
      </Table.Header>
      <Table.Body>
        <Table.Row id="charizard">
          <Table.Cell>Charizard</Table.Cell>
          <Table.Cell>Fire, Flying</Table.Cell>
          <Table.Cell>67</Table.Cell>
        </Table.Row>
        <Table.Row id="blastoise">
          <Table.Cell>Blastoise</Table.Cell>
          <Table.Cell>Water</Table.Cell>
          <Table.Cell>56</Table.Cell>
        </Table.Row>
        <Table.Row id="venusaur">
          <Table.Cell>Venusaur</Table.Cell>
          <Table.Cell>Grass, Poison</Table.Cell>
          <Table.Cell>83</Table.Cell>
        </Table.Row>
        <Table.Row id="pikachu">
          <Table.Cell>Pikachu</Table.Cell>
          <Table.Cell>Electric</Table.Cell>
          <Table.Cell>100</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
  args: {
    "aria-label": "Pokemon",
    onCellAction: fn(),
    onRowAction: fn(),
    onSortChange: fn(),
    onSearchChange: fn(),
  },
})`,...R.input.parameters?.docs?.source}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column title="Basic Info" showDivider>
          <Table.Column id="name" isRowHeader>
            Name
          </Table.Column>
          <Table.Column id="type" showDivider>
            Type
          </Table.Column>
        </Table.Column>
        <Table.Column title="Stats">
          <Table.Column id="hp" showDivider>
            HP
          </Table.Column>
          <Table.Column id="attack" showDivider>
            Attack
          </Table.Column>
          <Table.Column id="defense">Defense</Table.Column>
        </Table.Column>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Charizard</Table.Cell>
          <Table.Cell>Fire, Flying</Table.Cell>
          <Table.Cell>78</Table.Cell>
          <Table.Cell>84</Table.Cell>
          <Table.Cell>78</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Blastoise</Table.Cell>
          <Table.Cell>Water</Table.Cell>
          <Table.Cell>79</Table.Cell>
          <Table.Cell>83</Table.Cell>
          <Table.Cell>100</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Venusaur</Table.Cell>
          <Table.Cell>Grass, Poison</Table.Cell>
          <Table.Cell>80</Table.Cell>
          <Table.Cell>82</Table.Cell>
          <Table.Cell>83</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Pikachu</Table.Cell>
          <Table.Cell>Electric</Table.Cell>
          <Table.Cell>35</Table.Cell>
          <Table.Cell>55</Table.Cell>
          <Table.Cell>40</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
  args: {
    "aria-label": "Pokemon stats",
  },
})`,...z.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    selectionMode: "multiple",
  },
})`,...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    selectionMode: "single",
  },
})`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => {
    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
      column: "name",
      direction: "descending",
    });

    const pokemons: Record<string, string>[] = [
      { name: "Charizard", type: "Fire, Flying", level: "67" },
      { name: "Blastoise", type: "Water", level: "56" },
      { name: "Venusaur", type: "Grass, Poison", level: "83" },
      { name: "Pikachu", type: "Electric", level: "100" },
    ];

    const sortedPokemon = [...pokemons].sort((a, b) => {
      const column = sortDescriptor.column as string;
      const order = a[column].localeCompare(b[column], undefined, {
        numeric: true,
      });
      return sortDescriptor.direction === "descending" ? -order : order;
    });

    return (
      <Table
        {...args}
        sortDescriptor={sortDescriptor}
        onSortChange={setSortDescriptor}
      >
        <Table.Header>
          <Table.Column id="name" isRowHeader allowsSorting>
            Name
          </Table.Column>
          <Table.Column id="type" allowsSorting>
            Type
          </Table.Column>
          <Table.Column id="level" allowsSorting>
            Level
          </Table.Column>
        </Table.Header>
        <Table.Body items={sortedPokemon}>
          {(pokemon) => (
            <Table.Row id={pokemon.name}>
              <Table.Cell>{pokemon.name}</Table.Cell>
              <Table.Cell>{pokemon.type}</Table.Cell>
              <Table.Cell>{pokemon.level}</Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table>
    );
  },
  args: {
    "aria-label": "Sortable Pokemon",
  },
})`,...H.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (props) => {
    const [searchDescriptor, setSearchDescriptor] = useState<SearchDescriptor>({
      column: "name",
      search: "Chariz",
    });

    const pokemons: Record<string, string>[] = [
      {
        name: "Charizard",
        type: "Fire, Flying",
        level: "67",
      },
      {
        name: "Blastoise",
        type: "Water",
        level: "56",
      },
      {
        name: "Venusaur",
        type: "Grass, Poison",
        level: "83",
      },
      {
        name: "Pikachu",
        type: "Electric",
        level: "100",
      },
    ];

    const filteredPokemon = pokemons.filter((pokemon) => {
      if (!searchDescriptor.search || !searchDescriptor.column) return true;

      return pokemon[searchDescriptor.column]
        .toLowerCase()
        .includes(searchDescriptor.search.toLowerCase());
    });

    return (
      <Table
        searchDescriptor={searchDescriptor}
        onSearchChange={setSearchDescriptor}
        {...props}
      >
        <Table.Header>
          <Table.Column id="name" allowsSearching isRowHeader>
            Name
          </Table.Column>
          <Table.Column id="type" allowsSearching width={200}>
            Type
          </Table.Column>
          <Table.Column id="level" width={100}>
            Level
          </Table.Column>
        </Table.Header>
        <Table.Body items={filteredPokemon}>
          {(pokemon) => (
            <Table.Row id={pokemon.name}>
              <Table.Cell>{pokemon.name}</Table.Cell>
              <Table.Cell>{pokemon.type}</Table.Cell>
              <Table.Cell>{pokemon.level}</Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table>
    );
  },
  args: {
    "aria-label": "Table with searching",
  },
})`,...U.input.parameters?.docs?.source}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column id="name" isRowHeader allowsSorting>
          Name
        </Table.Column>
        <Table.Column id="type" allowsSorting>
          Type
        </Table.Column>
        <Table.Column id="level" allowsSorting>
          Level
        </Table.Column>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Charizard</Table.Cell>
          <Table.Cell>Fire, Flying</Table.Cell>
          <Table.Cell>67</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Blastoise</Table.Cell>
          <Table.Cell>Water</Table.Cell>
          <Table.Cell>56</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Venusaur</Table.Cell>
          <Table.Cell>Grass, Poison</Table.Cell>
          <Table.Cell>83</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Pikachu</Table.Cell>
          <Table.Cell>Electric</Table.Cell>
          <Table.Cell>100</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
  args: {
    "aria-label": "Pokemon",
    sortDescriptor: {
      column: "name",
      direction: "descending",
    },
    sortVisibility: "always",
    icons: {
      searchClose: "close",
      searchOpen: "search",
      sortAscending: "arrow_upward",
      sortDescending: "arrow_downward",
      sortNeutral: "sort",
    },
  },
})`,...W.input.parameters?.docs?.source}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column isRowHeader>Name</Table.Column>
        <Table.Column>Type</Table.Column>
        <Table.Column>Level</Table.Column>
      </Table.Header>
      <Table.Body isLoading loadingRows={8} />
    </Table>
  ),
  args: {
    "aria-label": "Pokemon",
  },
})`,...G.input.parameters?.docs?.source}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column isRowHeader>Name</Table.Column>
        <Table.Column>Type</Table.Column>
        <Table.Column>Level</Table.Column>
      </Table.Header>
      <Table.Body
        renderEmpty={
          <Flex $justify="center">There are no rows available!</Flex>
        }
      />
    </Table>
  ),
  args: {
    "aria-label": "Empty table",
  },
})`,...K.input.parameters?.docs?.source}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <>
      <Table {...args}>
        <Table.Header>
          <Table.Column isRowHeader>Name</Table.Column>
          <Table.Column>Type</Table.Column>
          <Table.Column>Level</Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Charizard</Table.Cell>
            <Table.Cell>Fire, Flying</Table.Cell>
            <Table.Cell>67</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Blastoise</Table.Cell>
            <Table.Cell>Water</Table.Cell>
            <Table.Cell>56</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Venusaur</Table.Cell>
            <Table.Cell>Grass, Poison</Table.Cell>
            <Table.Cell>83</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Pikachu</Table.Cell>
            <Table.Cell>Electric</Table.Cell>
            <Table.Cell>100</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
      <Table.Bottom>
        <Flex $align="center" $height="100%" $pl="var(--table-padding-horz)">
          <Button variant="secondary">
            <MaterialIcon icon="add" />
            Add Pokemon
          </Button>
        </Flex>
      </Table.Bottom>
    </>
  ),
  args: {
    "aria-label": "Pokemon",
    hasBottom: true,
  },
})`,...q.input.parameters?.docs?.source}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <>
      <Table {...args}>
        <Table.Header>
          <Table.Column isRowHeader>Name</Table.Column>
          <Table.Column>Type</Table.Column>
          <Table.Column>Level</Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Charizard</Table.Cell>
            <Table.Cell>Fire, Flying</Table.Cell>
            <Table.Cell>67</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Blastoise</Table.Cell>
            <Table.Cell>Water</Table.Cell>
            <Table.Cell>56</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Venusaur</Table.Cell>
            <Table.Cell>Grass, Poison</Table.Cell>
            <Table.Cell>83</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Pikachu</Table.Cell>
            <Table.Cell>Electric</Table.Cell>
            <Table.Cell>100</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
      <Table.Bottom>
        <Flex
          $align="center"
          $justify="end"
          $height="100%"
          $pr="var(--table-padding-horz)"
        >
          <Pagination>
            <Flex $align="center">
              <Pagination.FirstPage />
              <Pagination.PrevPage />
              <Pagination.CurrentPage />
              <Pagination.NextPage />
              <Pagination.LastPage />
            </Flex>
          </Pagination>
        </Flex>
      </Table.Bottom>
    </>
  ),
  args: {
    "aria-label": "Pokemon",
    hasBottom: true,
  },
})`,...J.input.parameters?.docs?.source}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div style={{ width: "800px", overflow: "auto" }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column isRowHeader showDivider width={100}>
          Name
        </Table.Column>
        <Table.Column>Type</Table.Column>
        <Table.Column>Level</Table.Column>
        <Table.Column>HP</Table.Column>
        <Table.Column>Attack</Table.Column>
        <Table.Column>Defense</Table.Column>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Charizard</Table.Cell>
          <Table.Cell>Fire, Flying</Table.Cell>
          <Table.Cell>67</Table.Cell>
          <Table.Cell>78</Table.Cell>
          <Table.Cell>84</Table.Cell>
          <Table.Cell>78</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Blastoise</Table.Cell>
          <Table.Cell>Water</Table.Cell>
          <Table.Cell>56</Table.Cell>
          <Table.Cell>79</Table.Cell>
          <Table.Cell>83</Table.Cell>
          <Table.Cell>100</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Venusaur</Table.Cell>
          <Table.Cell>Grass, Poison</Table.Cell>
          <Table.Cell>83</Table.Cell>
          <Table.Cell>80</Table.Cell>
          <Table.Cell>82</Table.Cell>
          <Table.Cell>83</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Pikachu</Table.Cell>
          <Table.Cell>Electric</Table.Cell>
          <Table.Cell>100</Table.Cell>
          <Table.Cell>35</Table.Cell>
          <Table.Cell>55</Table.Cell>
          <Table.Cell>40</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
  args: {
    "aria-label": "Pokemon",
    isSticky: true,
    style: {
      width: "1000px",
    },
  },
})`,...Y.input.parameters?.docs?.source}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    striped: "odd",
  },
})`,...X.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column isRowHeader>Name</Table.Column>
        <Table.Column align="right">Type</Table.Column>
        <Table.Column align="right">Level</Table.Column>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Charizard</Table.Cell>
          <Table.Cell>Fire, Flying</Table.Cell>
          <Table.Cell>67</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Blastoise</Table.Cell>
          <Table.Cell>Water</Table.Cell>
          <Table.Cell>56</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Venusaur</Table.Cell>
          <Table.Cell>Grass, Poison</Table.Cell>
          <Table.Cell>83</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Pikachu</Table.Cell>
          <Table.Cell>Electric</Table.Cell>
          <Table.Cell>100</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
  args: {
    "aria-label": "Pokemon",
  },
})`,...Z.input.parameters?.docs?.source}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column isRowHeader>
          <Text $transform="uppercase">Name</Text>
        </Table.Column>
        <Table.Column>
          <Text $transform="uppercase">Type</Text>
        </Table.Column>
        <Table.Column>
          <Text $transform="uppercase">Level</Text>
        </Table.Column>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Charizard</Table.Cell>
          <Table.Cell>Fire, Flying</Table.Cell>
          <Table.Cell>67</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Blastoise</Table.Cell>
          <Table.Cell>Water</Table.Cell>
          <Table.Cell>56</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Venusaur</Table.Cell>
          <Table.Cell>Grass, Poison</Table.Cell>
          <Table.Cell>83</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Pikachu</Table.Cell>
          <Table.Cell>Electric</Table.Cell>
          <Table.Cell>100</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
  args: {
    "aria-label": "Pokemon",
  },
})`,...Q.input.parameters?.docs?.source}}},$.input.parameters={...$.input.parameters,docs:{...$.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function ReorderableRowsStory(args) {
    const [rows, setRows] = useState(reorderableRows);
    const { dragAndDropHooks } = useDragAndDrop({
      getItems: (keys) =>
        [...keys].map((key) => ({ "text/plain": String(key) })),
      onReorder: (event) => {
        setRows((current) => {
          // Find the boundary in the original rows, since the target can be
          // one of the dragged rows (dropping right next to itself)
          const index = current.findIndex((row) => row.id === event.target.key);
          const boundary =
            event.target.dropPosition === "before" ? index : index + 1;
          const isDragged = (row: { id: string }) => event.keys.has(row.id);
          const dragged = current.filter(isDragged);
          const rest = current.filter((row) => !isDragged(row));
          const at = current
            .slice(0, boundary)
            .filter((row) => !isDragged(row)).length;
          return [...rest.slice(0, at), ...dragged, ...rest.slice(at)];
        });
      },
    });

    return (
      <Table
        {...args}
        aria-label="Reorderable Pokémon"
        dragAndDropHooks={dragAndDropHooks}
      >
        <Table.Header>
          <Table.Column id="drag" width={56} aria-label="Order">
            {""}
          </Table.Column>
          <Table.Column id="name" isRowHeader>
            Name
          </Table.Column>
          <Table.Column id="type">Type</Table.Column>
        </Table.Header>
        <Table.Body items={rows}>
          {(row) => (
            <Table.Row id={row.id}>
              <Table.Cell>
                <IconButton
                  slot="drag"
                  icon="drag_indicator"
                  aria-label={\`Drag \${row.name}\`}
                />
              </Table.Cell>
              <Table.Cell>{row.name}</Table.Cell>
              <Table.Cell>{row.type}</Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const rowNames = () =>
      canvas.getAllByRole("rowheader").map((cell) => cell.textContent);

    canvas.getByRole("row", { name: /Charizard/ }).focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(
      canvas.getByRole("button", { name: "Drag Charizard" })
    ).toHaveFocus();
    await userEvent.keyboard("{Enter}");

    const target = await canvas.findByRole("button", {
      name: "Insert between Blastoise and Venusaur",
    });
    target.focus();
    await userEvent.keyboard("{Enter}");

    await waitFor(() =>
      expect(rowNames()).toEqual([
        "Blastoise",
        "Charizard",
        "Venusaur",
        "Pikachu",
      ])
    );
  },
})`,...$.input.parameters?.docs?.source},description:{story:`Rows reorder by dragging them, or with the keyboard: focus a row, press
→ to reach its drag button, press Enter, Tab to a place and press Enter
again.`,...$.input.parameters?.docs?.description}}}})))()}Wt();export{W as CustomizeIcons,G as LoadingState,B as MultipleSelection,z as NestedColumns,R as Primary,K as RenderEmptyTable,$ as ReorderableRows,U as SearchableColumns,V as SingleSelection,H as SortableHeaders,Y as StickyRowHeader,Q as UpperCaseColumnHeaders,J as WithPagination,Z as WithRightAlignedColumns,X as WithStripedRows,q as WithTableBottom,Ut as __namedExportsOrder};