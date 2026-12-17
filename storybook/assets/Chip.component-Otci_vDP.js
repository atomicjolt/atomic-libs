import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{J as n,Rt as r,St as i,Y as a}from"./iframe-DXHPnTil.js";import{a as o,c as s,i as c,l,n as u,r as d,s as f,t as p}from"./useObjectRef-BKU6Sz5l.js";import{a as m,c as h,n as g,o as _,t as v}from"./focusSafely-Iovxok1S.js";import{a as y,r as ee}from"./FocusScope-BemDhBne.js";import{i as te,n as b,r as x,t as S}from"./utils-Y9KeazpX.js";import{n as C,t as w}from"./filterDOMProps-PICRmxyX.js";import{_ as ne,h as re,n as ie,t as ae}from"./usePress-BBciuGv6.js";import{l as T,n as oe,p as se,t as ce,x as le}from"./useSelectableItem-BK-tT9J4.js";import{n as ue,t as E}from"./getScrollParent-DCrM_mNF.js";import{n as D,r as de}from"./scrollIntoView-BKCpVg-x.js";import{n as fe,t as pe}from"./useDescription-C7HqnL81.js";import{a as me,o as he}from"./useRenderProps-95c_LSnC.js";import{n as ge,t as _e}from"./mixins-BsQlm3PN.js";import{n as ve,t as ye}from"./useField-DJuth4ri.js";import{n as be,t as xe}from"./context-DI4n8Lrx.js";import{n as Se,r as Ce}from"./useLocalizedStringFormatter-BA4hnuyc.js";import{i as we,n as Te}from"./useFocusable-W_qxoJLs.js";import{n as Ee,t as De}from"./useFocusWithin-Bacz5AFt.js";import{n as Oe,t as ke}from"./useFocusRing-BjWMgwFZ.js";import{n as Ae,t as je}from"./useHasTabbableChild-cJhpvMBJ.js";import{n as Me,t as Ne}from"./IconButton.component-BKE3W_tE.js";import{n as Pe,t as Fe}from"./useLink-BcHfsCNU.js";import{n as Ie,t as Le}from"./ListKeyboardDelegate-D2XCdSTz.js";import{n as Re,t as ze}from"./useSelectableList-CTaZpFrL.js";import{i as Be,n as Ve,r as He,t as Ue}from"./useHighlightSelectionDescription-C8Tp2bT2.js";function We(e,t){let{id:n}=O.get(e)??{};if(!n)throw Error(`Unknown list`);return`${n}-${Ge(t)}`}function Ge(e){return typeof e==`string`?e.replace(/\s*/g,``):``+e}var O;function Ke(){return(Ke=e((()=>{O=new WeakMap})))()}function qe(e,t,n){let{isVirtualized:r,keyboardDelegate:i,layoutDelegate:a,onAction:o,disallowTypeAhead:c,linkBehavior:l=`action`,keyboardNavigationBehavior:u=`arrow`}=e;!e[`aria-label`]&&!e[`aria-labelledby`]&&console.warn(`An aria-label or aria-labelledby prop is required for accessibility.`);let{listProps:f}=ze({selectionManager:t.selectionManager,collection:t.collection,disabledKeys:t.disabledKeys,ref:n,keyboardDelegate:i,layoutDelegate:a,isVirtualized:r,selectOnFocus:t.selectionManager.selectionBehavior===`replace`,shouldFocusWrap:e.shouldFocusWrap,linkBehavior:l,disallowTypeAhead:c,autoFocus:e.autoFocus}),p=s(e.id);O.set(t,{id:p,onAction:o,linkBehavior:l,keyboardNavigationBehavior:u});let m=Ue({selectionManager:t.selectionManager,hasItemActions:!!o}),h=je(n,{isDisabled:t.collection.size!==0}),g=w(e,{labelable:!0}),_=d(g,{role:`grid`,id:p,"aria-multiselectable":t.selectionManager.selectionMode===`multiple`?`true`:void 0},t.collection.size===0?{tabIndex:h?-1:0}:f,m);return r&&(_[`aria-rowcount`]=t.collection.size,_[`aria-colcount`]=1),He({},t),{gridProps:_}}function Je(){return(Je=e((()=>{Ke(),l(),C(),c(),Ve(),Be(),Ae(),Re()})))()}function Ye(e,t,n){let{node:r,isVirtualized:i,shouldSelectOnPressUp:a}=e,{direction:s}=xe(),{onAction:c,linkBehavior:l,keyboardNavigationBehavior:u}=O.get(t),p=f(),m=(0,Ze.useRef)(null),h=()=>{n.current!==null&&(m.current!=null&&r.key!==m.current||!n.current?.contains(document.activeElement))&&v(n.current)},g={},y=e.hasChildItems,te=t.selectionManager.isLink(r.key);if(r!=null&&`expandedKeys`in t){var b;let e=(b=t.collection).getChildren?.call(b,r.key);y||=[...e??[]].length>1,c==null&&!te&&t.selectionManager.selectionMode===`none`&&y&&(c=()=>t.toggleKey(r.key));let n=y?t.expandedKeys.has(r.key):void 0,i=1;if(r.level>0&&r?.parentKey!=null){let e=t.collection.getItem(r.parentKey);if(e){var x;let n=(x=t.collection).getChildren?.call(x,e.key);i=le(n).index+1}}else i=([...t.collection].filter(e=>e.level===0).at(-1)?.index??0)+1;g={"aria-expanded":n,"aria-level":r.level+1,"aria-posinset":r?.index+1,"aria-setsize":i}}let{itemProps:S,...C}=ce({selectionManager:t.selectionManager,key:r.key,ref:n,isVirtualized:i,shouldSelectOnPressUp:a,onAction:c||r.props?.onAction?o(r.props?.onAction,c?()=>c(r.key):void 0):void 0,focus:h,linkBehavior:l}),w=e=>{if(!e.currentTarget.contains(e.target)||!n.current||!document.activeElement)return;let i=ee(n.current);if(i.currentNode=document.activeElement,`expandedKeys`in t&&document.activeElement===n.current&&(e.key===k.expand[s]&&t.selectionManager.focusedKey===r.key&&y&&!t.expandedKeys.has(r.key)||e.key===k.collapse[s]&&t.selectionManager.focusedKey===r.key&&y&&t.expandedKeys.has(r.key)))t.toggleKey(r.key),e.stopPropagation();else switch(e.key){case`ArrowLeft`:if(u===`arrow`){let t=s===`rtl`?i.nextNode():i.previousNode();if(t)e.preventDefault(),e.stopPropagation(),v(t),D(t,{containingElement:E(n.current)});else if(e.preventDefault(),e.stopPropagation(),s===`rtl`)v(n.current),D(n.current,{containingElement:E(n.current)});else{i.currentNode=n.current;let e=Xe(i);e&&(v(e),D(e,{containingElement:E(n.current)}))}}break;case`ArrowRight`:if(u===`arrow`){let t=s===`rtl`?i.previousNode():i.nextNode();if(t)e.preventDefault(),e.stopPropagation(),v(t),D(t,{containingElement:E(n.current)});else if(e.preventDefault(),e.stopPropagation(),s===`ltr`)v(n.current),D(n.current,{containingElement:E(n.current)});else{i.currentNode=n.current;let e=Xe(i);e&&(v(e),D(e,{containingElement:E(n.current)}))}}break;case`ArrowUp`:case`ArrowDown`:if(!e.altKey&&n.current.contains(e.target)){var a;e.stopPropagation(),e.preventDefault(),(a=n.current.parentElement)==null||a.dispatchEvent(new KeyboardEvent(e.nativeEvent.type,e.nativeEvent))}break;case`Tab`:if(u===`tab`){let t=ee(n.current,{tabbable:!0});t.currentNode=document.activeElement,(e.shiftKey?t.previousNode():t.nextNode())&&e.stopPropagation()}}},ne=e=>{m.current=r.key,e.target!==n.current&&(_()||t.selectionManager.setFocusedKey(r.key))},ie=re(r.props),ae=C.hasAction?ie:{},T=d(S,ae,{role:`row`,onKeyDownCapture:w,onFocus:ne,"aria-label":r.textValue||void 0,"aria-selected":t.selectionManager.canSelectItem(r.key)?t.selectionManager.isSelected(r.key):void 0,"aria-disabled":t.selectionManager.isDisabled(r.key)||void 0,"aria-labelledby":p&&r.textValue?`${We(t,r.key)} ${p}`:void 0,id:We(t,r.key)});i&&(T[`aria-rowindex`]=r.index+1);let oe={role:`gridcell`,"aria-colindex":1};return{rowProps:{...d(T,g)},gridCellProps:oe,descriptionProps:{id:p},...C}}function Xe(e){let t=null,n=null;do n=e.lastChild(),n&&(t=n);while(n);return t}var Ze,k;function Qe(){return(Qe=e((()=>{Ke(),l(),de(),ue(),ne(),c(),g(),y(),Ze=r(),h(),oe(),be(),k={expand:{ltr:`ArrowRight`,rtl:`ArrowLeft`},collapse:{ltr:`ArrowLeft`,rtl:`ArrowRight`}}})))()}function $e(e,t,n){let{direction:r}=xe(),i=e.keyboardDelegate||new Le({collection:t.collection,ref:n,orientation:`horizontal`,direction:r,disabledKeys:t.disabledKeys,disabledBehavior:t.selectionManager.disabledBehavior}),{labelProps:a,fieldProps:o,descriptionProps:s,errorMessageProps:c}=ye({...e,labelElementType:`span`}),{gridProps:l}=qe({...e,...o,keyboardDelegate:i,shouldFocusWrap:!0,linkBehavior:`override`},t,n),[u,f]=(0,A.useState)(!1),{focusWithinProps:p}=De({onFocusWithinChange:f}),m=w(e),h=(0,A.useRef)(t.collection.size);return(0,A.useEffect)(()=>{n.current&&h.current>0&&t.collection.size===0&&u&&n.current.focus(),h.current=t.collection.size},[t.collection.size,u,n]),j.set(t,{onRemove:e.onRemove}),{gridProps:d(l,m,{role:t.collection.size?`grid`:null,"aria-atomic":!1,"aria-relevant":`additions`,"aria-live":u?`polite`:`off`,...p,...o}),labelProps:a,descriptionProps:s,errorMessageProps:c}}var A,j;function M(){return(M=e((()=>{C(),c(),Ie(),A=r(),ve(),Ee(),Je(),be(),j=new WeakMap})))()}var N;function et(){return(et=e((()=>{N={},N={removeButtonLabel:`إزالة`,removeDescription:`اضغط على مفتاح DELETE لإزالة علامة.`}})))()}var P;function tt(){return(tt=e((()=>{P={},P={removeButtonLabel:`Премахване`,removeDescription:`Натиснете Delete, за да премахнете маркера.`}})))()}var F;function nt(){return(nt=e((()=>{F={},F={removeButtonLabel:`Odebrat`,removeDescription:`Stisknutím klávesy Delete odeberete značku.`}})))()}var I;function rt(){return(rt=e((()=>{I={},I={removeButtonLabel:`Fjern`,removeDescription:`Tryk på Slet for at fjerne tag.`}})))()}var L;function it(){return(it=e((()=>{L={},L={removeButtonLabel:`Entfernen`,removeDescription:`Auf „Löschen“ drücken, um das Tag zu entfernen.`}})))()}var R;function at(){return(at=e((()=>{R={},R={removeButtonLabel:`Κατάργηση`,removeDescription:`Πατήστε Διαγραφή για να καταργήσετε την ετικέτα.`}})))()}var z;function ot(){return(ot=e((()=>{z={},z={removeDescription:`Press Delete to remove tag.`,removeButtonLabel:`Remove`}})))()}var B;function st(){return(st=e((()=>{B={},B={removeButtonLabel:`Quitar`,removeDescription:`Pulse Eliminar para quitar la etiqueta.`}})))()}var V;function ct(){return(ct=e((()=>{V={},V={removeButtonLabel:`Eemalda`,removeDescription:`Sildi eemaldamiseks vajutage kustutusklahvi Delete.`}})))()}var H;function lt(){return(lt=e((()=>{H={},H={removeButtonLabel:`Poista`,removeDescription:`Poista tunniste painamalla Poista-painiketta.`}})))()}var U;function ut(){return(ut=e((()=>{U={},U={removeButtonLabel:`Supprimer`,removeDescription:`Appuyez sur Supprimer pour supprimer l’étiquette.`}})))()}var W;function dt(){return(dt=e((()=>{W={},W={removeButtonLabel:`הסר`,removeDescription:`לחץ על מחק כדי להסיר תג.`}})))()}var G;function ft(){return(ft=e((()=>{G={},G={removeButtonLabel:`Ukloni`,removeDescription:`Pritisnite Delete za uklanjanje oznake.`}})))()}var K;function pt(){return(pt=e((()=>{K={},K={removeButtonLabel:`Eltávolítás`,removeDescription:`Nyomja meg a Delete billentyűt a címke eltávolításához.`}})))()}var q;function mt(){return(mt=e((()=>{q={},q={removeButtonLabel:`Rimuovi`,removeDescription:`Premi Elimina per rimuovere il tag.`}})))()}var J;function ht(){return(ht=e((()=>{J={},J={removeButtonLabel:`削除`,removeDescription:`タグを削除するには、Delete キーを押します。`}})))()}var gt;function _t(){return(_t=e((()=>{gt={},gt={removeButtonLabel:`제거`,removeDescription:`태그를 제거하려면 Delete 키를 누르십시오.`}})))()}var Y;function vt(){return(vt=e((()=>{Y={},Y={removeButtonLabel:`Pašalinti`,removeDescription:`Norėdami pašalinti žymą, paspauskite „Delete“ klavišą.`}})))()}var X;function yt(){return(yt=e((()=>{X={},X={removeButtonLabel:`Noņemt`,removeDescription:`Nospiediet Delete [Dzēst], lai noņemtu tagu.`}})))()}var bt;function xt(){return(xt=e((()=>{bt={},bt={removeButtonLabel:`Fjern`,removeDescription:`Trykk på Slett for å fjerne taggen.`}})))()}var St;function Ct(){return(Ct=e((()=>{St={},St={removeButtonLabel:`Verwijderen`,removeDescription:`Druk op Verwijderen om de tag te verwijderen.`}})))()}var wt;function Tt(){return(Tt=e((()=>{wt={},wt={removeButtonLabel:`Usuń`,removeDescription:`Naciśnij Usuń, aby usunąć znacznik.`}})))()}var Et;function Dt(){return(Dt=e((()=>{Et={},Et={removeButtonLabel:`Remover`,removeDescription:`Pressione Delete para remover a tag.`}})))()}var Ot;function kt(){return(kt=e((()=>{Ot={},Ot={removeButtonLabel:`Eliminar`,removeDescription:`Prima Delete para eliminar a tag.`}})))()}var At;function jt(){return(jt=e((()=>{At={},At={removeButtonLabel:`Îndepărtaţi`,removeDescription:`Apăsați pe Delete (Ștergere) pentru a elimina eticheta.`}})))()}var Mt;function Nt(){return(Nt=e((()=>{Mt={},Mt={removeButtonLabel:`Удалить`,removeDescription:`Нажмите DELETE, чтобы удалить тег.`}})))()}var Pt;function Ft(){return(Ft=e((()=>{Pt={},Pt={removeButtonLabel:`Odstrániť`,removeDescription:`Ak chcete odstrániť značku, stlačte kláves Delete.`}})))()}var It;function Lt(){return(Lt=e((()=>{It={},It={removeButtonLabel:`Odstrani`,removeDescription:`Pritisnite Delete, da odstranite oznako.`}})))()}var Rt;function zt(){return(zt=e((()=>{Rt={},Rt={removeButtonLabel:`Ukloni`,removeDescription:`Pritisnite Obriši da biste uklonili oznaku.`}})))()}var Bt;function Vt(){return(Vt=e((()=>{Bt={},Bt={removeButtonLabel:`Ta bort`,removeDescription:`Tryck på Radera för att ta bort taggen.`}})))()}var Ht;function Ut(){return(Ut=e((()=>{Ht={},Ht={removeButtonLabel:`Kaldır`,removeDescription:`Etiketi kaldırmak için Sil tuşuna basın.`}})))()}var Z;function Wt(){return(Wt=e((()=>{Z={},Z={removeButtonLabel:`Вилучити`,removeDescription:`Натисніть Delete, щоб вилучити тег.`}})))()}var Gt;function Kt(){return(Kt=e((()=>{Gt={},Gt={removeButtonLabel:`删除`,removeDescription:`按下“删除”以删除标记。`}})))()}var qt;function Jt(){return(Jt=e((()=>{qt={},qt={removeButtonLabel:`移除`,removeDescription:`按 Delete 鍵以移除標記。`}})))()}var Yt;function Xt(){return(Xt=e((()=>{et(),tt(),nt(),rt(),it(),at(),ot(),st(),ct(),lt(),ut(),dt(),ft(),pt(),mt(),ht(),_t(),vt(),yt(),xt(),Ct(),Tt(),Dt(),kt(),jt(),Nt(),Ft(),Lt(),zt(),Vt(),Ut(),Wt(),Kt(),Jt(),Yt={},Yt={"ar-AE":N,"bg-BG":P,"cs-CZ":F,"da-DK":I,"de-DE":L,"el-GR":R,"en-US":z,"es-ES":B,"et-EE":V,"fi-FI":H,"fr-FR":U,"he-IL":W,"hr-HR":G,"hu-HU":K,"it-IT":q,"ja-JP":J,"ko-KR":gt,"lt-LT":Y,"lv-LV":X,"nb-NO":bt,"nl-NL":St,"pl-PL":wt,"pt-BR":Et,"pt-PT":Ot,"ro-RO":At,"ru-RU":Mt,"sk-SK":Pt,"sl-SI":It,"sr-SP":Rt,"sv-SE":Bt,"tr-TR":Ht,"uk-UA":Z,"zh-CN":Gt,"zh-TW":qt}})))()}function Zt(e){return e&&e.__esModule?e.default:e}function Qt(e,t,n){let{item:r}=e,i=Se(Zt(Yt),`@react-aria/tag`),a=s(),{onRemove:o}=j.get(t)||{},{rowProps:c,gridCellProps:l,...u}=Ye({node:r},t,n);delete c.onKeyDownCapture;let{descriptionProps:f,...p}=u,h=t.disabledKeys.has(r.key)||r.props.isDisabled,g=e=>{if(e.key===`Delete`||e.key===`Backspace`){if(h)return;e.preventDefault(),t.selectionManager.isSelected(r.key)?o?.(new Set(t.selectionManager.selectedKeys)):o?.(new Set([r.key]))}},_=m();_===`virtual`&&typeof window<`u`&&`ontouchstart`in window&&(_=`pointer`);let v=o&&(_===`keyboard`||_===`virtual`)?i.format(`removeDescription`):``,y=pe(v),ee=r.key===t.selectionManager.focusedKey,te=t.selectionManager.focusedKey!=null,b=-1;h||!ee&&te||(b=0);let x=w(r.props),S=re(r.props),{focusableProps:C}=Te({isDisabled:h},n);return{removeButtonProps:{"aria-label":i.format(`removeButtonLabel`),"aria-labelledby":`${a} ${c.id}`,isDisabled:h,id:a,onPress:()=>o?o(new Set([r.key])):null,excludeFromTabOrder:!0},rowProps:d(C,c,x,S,{tabIndex:b,onKeyDown:o?g:void 0,"aria-describedby":y[`aria-describedby`]}),gridCellProps:d(l,{"aria-errormessage":e[`aria-errormessage`],"aria-label":e[`aria-label`]}),...p,allowsRemoving:!!o}}function $t(){return($t=e((()=>{M(),Xt(),l(),fe(),C(),ne(),c(),h(),we(),Qe(),Ce()})))()}function en(e){let t=[`isPressed`,`preventFocusOnPress`,`shouldCancelOnPointerExit`,`allowTextSelectionOnPress`,`onPress`,`onPressStart`,`onPressEnd`,`onPressChange`,`onPressUp`].some(t=>t in e)?`button`:void 0,{pressProps:n,isPressed:r}=ae(e);return{pressProps:{...n,role:t},isPressed:r}}function tn(){return(tn=e((()=>{ie()})))()}var nn,rn,an,on;function sn(){return(sn=e((()=>{b(),nn=r(),rn=S(),an=(0,nn.createContext)(null),on=S()})))()}var Q,cn;function ln(){return(ln=e((()=>{a(),_e(),Q=n.div`
  ${ge.Bold}
  display: flex;
  align-items: center;
  min-height: 2.2rem;
  padding: 0.3rem 0.6rem;
  line-height: 1;
  font-size: 1.2rem;
  gap: 0.6rem;

  .aje-btn--chip {
    --btn-height: 2.2rem;
    --btn-padding-horiz: 0;
    --btn-padding-vert: 0;
    --btn-bg-clr: none;
    --btn-hover-bg-clr: var(--chip-btn-hover-bg-clr);
    --btn-pressed-transform: none;
    --btn-border-radius: 0 var(--chip-radius) var(--chip-radius) 0;
    --btn-text-clr: var(--chip-text-clr);
    --btn-hover-text-clr: var(--chip-text-clr);

    width: 2.2rem;
    position: relative;
    isolation: isolate;
    margin-right: -0.6rem;
    margin-top: -0.6rem;
    margin-bottom: -0.6rem;
  }
`,cn=n.div`
  display: inline-block;
  background-color: var(--chip-bg-clr);
  color: var(--chip-text-clr);
  border-radius: var(--chip-radius);
  border: var(--chip-border);
  text-decoration: none;
  cursor: default;

  &.aje-chip--success {
    --chip-bg-clr: var(--success-clr-subtle);
    --chip-border: 1px solid var(--success-clr-subtle-border);
    --chip-hover-bg-clr: var(--success-clr-subtle-hover);
    --chip-btn-hover-bg-clr: var(--success-clr-subtle-hover);
    --chip-text-clr: var(--success-clr-subtle-text);
  }

  &.aje-chip--warning {
    --chip-bg-clr: var(--warning-clr-subtle);
    --chip-text-clr: var(--warning-clr-subtle-text);
    --chip-hover-bg-clr: var(--warning-clr-subtle-hover);
    --chip-btn-hover-bg-clr: var(--warning-clr-subtle-hover);
    --chip-border: 1px solid var(--warning-clr-subtle-border);
  }

  &.aje-chip--danger {
    --chip-bg-clr: var(--error-clr-subtle);
    --chip-text-clr: var(--error-clr-subtle-text);
    --chip-hover-bg-clr: var(--error-clr-subtle-hover);
    --chip-btn-hover-bg-clr: var(--error-clr-subtle-hover);
    --chip-border: 1px solid var(--error-clr-subtle-border);
  }

  &[role="button"]:hover,
  &[aria-selected]:hover,
  &:is(a):hover {
    cursor: pointer;
    --chip-bg-clr: var(--chip-hover-bg-clr);
  }

  /* For some reason, when you click the remove button on a
    chip, the focus moves to the last keyboard-focused element.
    BUT it doesn't set the focus-visible attribute to true.
    So we have to setup the outline twice
  */
  &:focus-visible {
    outline: none;
  }

  &[data-focus-visible="true"] {
    outline: var(--outline);

    &:focus-within {
      outline: var(--outline);
    }
  }

  &[aria-selected="true"] {
    --chip-bg-clr: var(--chip-selected-bg-clr);
    --chip-text-clr: var(--chip-selected-text-clr);
    --chip-hover-bg-clr: var(--chip-selected-hover-bg-clr);
    --chip-btn-hover-bg-clr: var(--chip-selected-hover-bg-clr);

    &:hover {
      --chip-hover-bg-clr: var(--chip-selected-hover-bg-clr);
    }
  }

  &[aria-disabled] {
    opacity: 0.5;

    ${Q} button::hover {
      &::before {
        background-color: var(--background-clr-subtle);
      }
    }
  }
`})))()}var un;function dn(){return(dn=e((()=>{b(),un=S()})))()}function fn(...e){let[t,n]=te(un,e[0],e[1]);if(e.length===2)return(0,$.jsx)(gn,{...t,ref:n,allowsRemoving:!!t.onRemove});let r=e[2];return(0,$.jsx)(pn,{item:r,itemRef:n,...t})}function pn(e){let{item:t}=e,n=p(e.itemRef),r=(0,mn.useContext)(an),{rowProps:i,gridCellProps:a,removeButtonProps:o,allowsRemoving:s,isFocused:c,isSelected:l}=Qt(e,r,n),{focusProps:u,isFocusVisible:f}=Oe({within:!0}),m=r.disabledKeys.has(t.key),h=he({componentClassName:`aje-chip`,values:{isSelected:l,isFocusVisible:f,isFocused:c},...e}),{linkProps:g}=Fe(e,n),_=d(i,u,e.href?g:{});return(0,$.jsx)(cn,{ref:n,as:e.href?`a`:`div`,..._,...h,...w(e),children:(0,$.jsxs)(Q,{...a,children:[h.children,s&&(0,$.jsx)(Ne,{icon:`close`,size:`small`,variant:`chip`,...d(o,{isDisabled:m})})]})})}var mn,$,hn,gn;function _n(){return(_n=e((()=>{mn=t(r(),1),C(),c(),u(),$t(),se(),Pe(),Me(),tn(),ke(),x(),me(),sn(),ln(),dn(),$=i(),hn=T(`item`,fn),gn=mn.forwardRef(function(e,t){let{className:n,variant:r,onRemove:i,isDisabled:a,children:o,allowsRemoving:s=!1,...c}=e,{pressProps:l}=en(c),{linkProps:u}=Fe(e,t),f=he({componentClassName:`aje-chip`,values:{isSelected:!1,isFocusVisible:!1,isFocused:!1},...e}),p=d({"aria-disabled":a||void 0},l,e.href?u:{});return(0,$.jsx)(cn,{as:e.href?`a`:`div`,ref:t,...p,...f,...w(e),children:(0,$.jsxs)(Q,{children:[f.children,s&&(0,$.jsx)(Ne,{icon:`close`,size:`small`,variant:`chip`,isDisabled:a,onPress:i})]})})})})))()}export{on as a,$e as c,rn as i,M as l,fn as n,an as o,_n as r,sn as s,hn as t};