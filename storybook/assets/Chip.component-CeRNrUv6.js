import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as n,X as r,Y as i,zt as a}from"./iframe-ByPTNf3W.js";import{a as o,c as s,i as c,l,n as u,r as d,s as f,t as p}from"./useObjectRef-BWqxJfWJ.js";import{a as m,c as h,n as g,o as _,t as v}from"./focusSafely-Cnl-pfKx.js";import{a as y,r as b}from"./FocusScope-CvuwmMPr.js";import{i as x,n as S,r as C,t as w}from"./utils-BZ-2-3Hv.js";import{n as T,t as E}from"./filterDOMProps-PICRmxyX.js";import{_ as D,h as ee,n as te,t as ne}from"./usePress-D_fg5ASv.js";import{l as O,n as re,p as ie,t as ae,x as oe}from"./useSelectableItem-DZnFvo-7.js";import{n as se,t as k}from"./getScrollParent-DCrM_mNF.js";import{n as A,r as ce}from"./scrollIntoView-BKCpVg-x.js";import{n as le,t as ue}from"./useDescription-BddtvF5S.js";import{n as de,r as fe}from"./useRenderProps-BrVrUkVP.js";import{n as pe,t as me}from"./mixins-BVFhmLJG.js";import{n as he,t as ge}from"./context-qoaq4r8Z.js";import{n as _e,r as ve}from"./useLocalizedStringFormatter-ueqUMA2-.js";import{i as ye,n as be}from"./useFocusable-DckABfOx.js";import{n as xe,t as Se}from"./useFocusWithin-CfQC61O2.js";import{n as Ce,t as we}from"./useFocusRing-BGl1shVP.js";import{n as Te,t as Ee}from"./useHasTabbableChild-CPa1d062.js";import{n as De,t as Oe}from"./IconButton.component-Cukiehoo.js";import{n as ke,t as Ae}from"./useField-DBbjXYyY.js";import{n as je,t as Me}from"./useLink-DDXgANdX.js";import{n as Ne,t as Pe}from"./ListKeyboardDelegate-CcAI6UG6.js";import{n as Fe,t as Ie}from"./useSelectableList-_DPrHqFL.js";import{i as Le,n as Re,r as ze,t as Be}from"./useHighlightSelectionDescription-bzQ-eDSg.js";function Ve(e,t){let{id:n}=j.get(e)??{};if(!n)throw Error(`Unknown list`);return`${n}-${He(t)}`}function He(e){return typeof e==`string`?e.replace(/\s*/g,``):``+e}var j;function M(){return(M=e((()=>{j=new WeakMap})))()}function Ue(e,t,n){let{isVirtualized:r,keyboardDelegate:i,layoutDelegate:a,onAction:o,disallowTypeAhead:c,linkBehavior:l=`action`,keyboardNavigationBehavior:u=`arrow`}=e;!e[`aria-label`]&&!e[`aria-labelledby`]&&console.warn(`An aria-label or aria-labelledby prop is required for accessibility.`);let{listProps:f}=Ie({selectionManager:t.selectionManager,collection:t.collection,disabledKeys:t.disabledKeys,ref:n,keyboardDelegate:i,layoutDelegate:a,isVirtualized:r,selectOnFocus:t.selectionManager.selectionBehavior===`replace`,shouldFocusWrap:e.shouldFocusWrap,linkBehavior:l,disallowTypeAhead:c,autoFocus:e.autoFocus}),p=s(e.id);j.set(t,{id:p,onAction:o,linkBehavior:l,keyboardNavigationBehavior:u});let m=Be({selectionManager:t.selectionManager,hasItemActions:!!o}),h=Ee(n,{isDisabled:t.collection.size!==0}),g=E(e,{labelable:!0}),_=d(g,{role:`grid`,id:p,"aria-multiselectable":t.selectionManager.selectionMode===`multiple`?`true`:void 0},t.collection.size===0?{tabIndex:h?-1:0}:f,m);return r&&(_[`aria-rowcount`]=t.collection.size,_[`aria-colcount`]=1),ze({},t),{gridProps:_}}function We(){return(We=e((()=>{M(),l(),T(),c(),Re(),Le(),Te(),Fe()})))()}function Ge(e,t,n){let{node:r,isVirtualized:i,shouldSelectOnPressUp:a}=e,{direction:s}=ge(),{onAction:c,linkBehavior:l,keyboardNavigationBehavior:u}=j.get(t),p=f(),m=(0,qe.useRef)(null),h=()=>{n.current!==null&&(m.current!=null&&r.key!==m.current||!n.current?.contains(document.activeElement))&&v(n.current)},g={},y=e.hasChildItems,x=t.selectionManager.isLink(r.key);if(r!=null&&`expandedKeys`in t){var S;let e=(S=t.collection).getChildren?.call(S,r.key);y||=[...e??[]].length>1,c==null&&!x&&t.selectionManager.selectionMode===`none`&&y&&(c=()=>t.toggleKey(r.key));let n=y?t.expandedKeys.has(r.key):void 0,i=1;if(r.level>0&&r?.parentKey!=null){let e=t.collection.getItem(r.parentKey);if(e){var C;let n=(C=t.collection).getChildren?.call(C,e.key);i=oe(n).index+1}}else i=([...t.collection].filter(e=>e.level===0).at(-1)?.index??0)+1;g={"aria-expanded":n,"aria-level":r.level+1,"aria-posinset":r?.index+1,"aria-setsize":i}}let{itemProps:w,...T}=ae({selectionManager:t.selectionManager,key:r.key,ref:n,isVirtualized:i,shouldSelectOnPressUp:a,onAction:c||r.props?.onAction?o(r.props?.onAction,c?()=>c(r.key):void 0):void 0,focus:h,linkBehavior:l}),E=e=>{if(!e.currentTarget.contains(e.target)||!n.current||!document.activeElement)return;let i=b(n.current);if(i.currentNode=document.activeElement,`expandedKeys`in t&&document.activeElement===n.current&&(e.key===N.expand[s]&&t.selectionManager.focusedKey===r.key&&y&&!t.expandedKeys.has(r.key)||e.key===N.collapse[s]&&t.selectionManager.focusedKey===r.key&&y&&t.expandedKeys.has(r.key)))t.toggleKey(r.key),e.stopPropagation();else switch(e.key){case`ArrowLeft`:if(u===`arrow`){let t=s===`rtl`?i.nextNode():i.previousNode();if(t)e.preventDefault(),e.stopPropagation(),v(t),A(t,{containingElement:k(n.current)});else if(e.preventDefault(),e.stopPropagation(),s===`rtl`)v(n.current),A(n.current,{containingElement:k(n.current)});else{i.currentNode=n.current;let e=Ke(i);e&&(v(e),A(e,{containingElement:k(n.current)}))}}break;case`ArrowRight`:if(u===`arrow`){let t=s===`rtl`?i.previousNode():i.nextNode();if(t)e.preventDefault(),e.stopPropagation(),v(t),A(t,{containingElement:k(n.current)});else if(e.preventDefault(),e.stopPropagation(),s===`ltr`)v(n.current),A(n.current,{containingElement:k(n.current)});else{i.currentNode=n.current;let e=Ke(i);e&&(v(e),A(e,{containingElement:k(n.current)}))}}break;case`ArrowUp`:case`ArrowDown`:if(!e.altKey&&n.current.contains(e.target)){var a;e.stopPropagation(),e.preventDefault(),(a=n.current.parentElement)==null||a.dispatchEvent(new KeyboardEvent(e.nativeEvent.type,e.nativeEvent))}break;case`Tab`:if(u===`tab`){let t=b(n.current,{tabbable:!0});t.currentNode=document.activeElement,(e.shiftKey?t.previousNode():t.nextNode())&&e.stopPropagation()}}},D=e=>{m.current=r.key,e.target!==n.current&&(_()||t.selectionManager.setFocusedKey(r.key))},te=ee(r.props),ne=T.hasAction?te:{},O=d(w,ne,{role:`row`,onKeyDownCapture:E,onFocus:D,"aria-label":r.textValue||void 0,"aria-selected":t.selectionManager.canSelectItem(r.key)?t.selectionManager.isSelected(r.key):void 0,"aria-disabled":t.selectionManager.isDisabled(r.key)||void 0,"aria-labelledby":p&&r.textValue?`${Ve(t,r.key)} ${p}`:void 0,id:Ve(t,r.key)});i&&(O[`aria-rowindex`]=r.index+1);let re={role:`gridcell`,"aria-colindex":1};return{rowProps:{...d(O,g)},gridCellProps:re,descriptionProps:{id:p},...T}}function Ke(e){let t=null,n=null;do n=e.lastChild(),n&&(t=n);while(n);return t}var qe,N;function Je(){return(Je=e((()=>{M(),l(),ce(),se(),D(),c(),g(),y(),qe=a(),h(),re(),he(),N={expand:{ltr:`ArrowRight`,rtl:`ArrowLeft`},collapse:{ltr:`ArrowLeft`,rtl:`ArrowRight`}}})))()}function Ye(e,t,n){let{direction:r}=ge(),i=e.keyboardDelegate||new Pe({collection:t.collection,ref:n,orientation:`horizontal`,direction:r,disabledKeys:t.disabledKeys,disabledBehavior:t.selectionManager.disabledBehavior}),{labelProps:a,fieldProps:o,descriptionProps:s,errorMessageProps:c}=Ae({...e,labelElementType:`span`}),{gridProps:l}=Ue({...e,...o,keyboardDelegate:i,shouldFocusWrap:!0,linkBehavior:`override`},t,n),[u,f]=(0,P.useState)(!1),{focusWithinProps:p}=Se({onFocusWithinChange:f}),m=E(e),h=(0,P.useRef)(t.collection.size);return(0,P.useEffect)(()=>{n.current&&h.current>0&&t.collection.size===0&&u&&n.current.focus(),h.current=t.collection.size},[t.collection.size,u,n]),F.set(t,{onRemove:e.onRemove}),{gridProps:d(l,m,{role:t.collection.size?`grid`:null,"aria-atomic":!1,"aria-relevant":`additions`,"aria-live":u?`polite`:`off`,...p,...o}),labelProps:a,descriptionProps:s,errorMessageProps:c}}var P,F;function I(){return(I=e((()=>{T(),c(),Ne(),P=a(),ke(),xe(),We(),he(),F=new WeakMap})))()}var L;function Xe(){return(Xe=e((()=>{L={},L={removeButtonLabel:`إزالة`,removeDescription:`اضغط على مفتاح DELETE لإزالة علامة.`}})))()}var R;function Ze(){return(Ze=e((()=>{R={},R={removeButtonLabel:`Премахване`,removeDescription:`Натиснете Delete, за да премахнете маркера.`}})))()}var z;function Qe(){return(Qe=e((()=>{z={},z={removeButtonLabel:`Odebrat`,removeDescription:`Stisknutím klávesy Delete odeberete značku.`}})))()}var B;function $e(){return($e=e((()=>{B={},B={removeButtonLabel:`Fjern`,removeDescription:`Tryk på Slet for at fjerne tag.`}})))()}var V;function et(){return(et=e((()=>{V={},V={removeButtonLabel:`Entfernen`,removeDescription:`Auf „Löschen“ drücken, um das Tag zu entfernen.`}})))()}var H;function tt(){return(tt=e((()=>{H={},H={removeButtonLabel:`Κατάργηση`,removeDescription:`Πατήστε Διαγραφή για να καταργήσετε την ετικέτα.`}})))()}var U;function nt(){return(nt=e((()=>{U={},U={removeDescription:`Press Delete to remove tag.`,removeButtonLabel:`Remove`}})))()}var W;function rt(){return(rt=e((()=>{W={},W={removeButtonLabel:`Quitar`,removeDescription:`Pulse Eliminar para quitar la etiqueta.`}})))()}var G;function it(){return(it=e((()=>{G={},G={removeButtonLabel:`Eemalda`,removeDescription:`Sildi eemaldamiseks vajutage kustutusklahvi Delete.`}})))()}var K;function at(){return(at=e((()=>{K={},K={removeButtonLabel:`Poista`,removeDescription:`Poista tunniste painamalla Poista-painiketta.`}})))()}var q;function ot(){return(ot=e((()=>{q={},q={removeButtonLabel:`Supprimer`,removeDescription:`Appuyez sur Supprimer pour supprimer l’étiquette.`}})))()}var J;function st(){return(st=e((()=>{J={},J={removeButtonLabel:`הסר`,removeDescription:`לחץ על מחק כדי להסיר תג.`}})))()}var ct;function lt(){return(lt=e((()=>{ct={},ct={removeButtonLabel:`Ukloni`,removeDescription:`Pritisnite Delete za uklanjanje oznake.`}})))()}var Y;function ut(){return(ut=e((()=>{Y={},Y={removeButtonLabel:`Eltávolítás`,removeDescription:`Nyomja meg a Delete billentyűt a címke eltávolításához.`}})))()}var X;function dt(){return(dt=e((()=>{X={},X={removeButtonLabel:`Rimuovi`,removeDescription:`Premi Elimina per rimuovere il tag.`}})))()}var ft;function pt(){return(pt=e((()=>{ft={},ft={removeButtonLabel:`削除`,removeDescription:`タグを削除するには、Delete キーを押します。`}})))()}var mt;function ht(){return(ht=e((()=>{mt={},mt={removeButtonLabel:`제거`,removeDescription:`태그를 제거하려면 Delete 키를 누르십시오.`}})))()}var gt;function _t(){return(_t=e((()=>{gt={},gt={removeButtonLabel:`Pašalinti`,removeDescription:`Norėdami pašalinti žymą, paspauskite „Delete“ klavišą.`}})))()}var vt;function yt(){return(yt=e((()=>{vt={},vt={removeButtonLabel:`Noņemt`,removeDescription:`Nospiediet Delete [Dzēst], lai noņemtu tagu.`}})))()}var bt;function xt(){return(xt=e((()=>{bt={},bt={removeButtonLabel:`Fjern`,removeDescription:`Trykk på Slett for å fjerne taggen.`}})))()}var St;function Ct(){return(Ct=e((()=>{St={},St={removeButtonLabel:`Verwijderen`,removeDescription:`Druk op Verwijderen om de tag te verwijderen.`}})))()}var wt;function Tt(){return(Tt=e((()=>{wt={},wt={removeButtonLabel:`Usuń`,removeDescription:`Naciśnij Usuń, aby usunąć znacznik.`}})))()}var Et;function Dt(){return(Dt=e((()=>{Et={},Et={removeButtonLabel:`Remover`,removeDescription:`Pressione Delete para remover a tag.`}})))()}var Ot;function kt(){return(kt=e((()=>{Ot={},Ot={removeButtonLabel:`Eliminar`,removeDescription:`Prima Delete para eliminar a tag.`}})))()}var At;function jt(){return(jt=e((()=>{At={},At={removeButtonLabel:`Îndepărtaţi`,removeDescription:`Apăsați pe Delete (Ștergere) pentru a elimina eticheta.`}})))()}var Mt;function Nt(){return(Nt=e((()=>{Mt={},Mt={removeButtonLabel:`Удалить`,removeDescription:`Нажмите DELETE, чтобы удалить тег.`}})))()}var Pt;function Ft(){return(Ft=e((()=>{Pt={},Pt={removeButtonLabel:`Odstrániť`,removeDescription:`Ak chcete odstrániť značku, stlačte kláves Delete.`}})))()}var It;function Lt(){return(Lt=e((()=>{It={},It={removeButtonLabel:`Odstrani`,removeDescription:`Pritisnite Delete, da odstranite oznako.`}})))()}var Rt;function zt(){return(zt=e((()=>{Rt={},Rt={removeButtonLabel:`Ukloni`,removeDescription:`Pritisnite Obriši da biste uklonili oznaku.`}})))()}var Bt;function Vt(){return(Vt=e((()=>{Bt={},Bt={removeButtonLabel:`Ta bort`,removeDescription:`Tryck på Radera för att ta bort taggen.`}})))()}var Ht;function Ut(){return(Ut=e((()=>{Ht={},Ht={removeButtonLabel:`Kaldır`,removeDescription:`Etiketi kaldırmak için Sil tuşuna basın.`}})))()}var Wt;function Gt(){return(Gt=e((()=>{Wt={},Wt={removeButtonLabel:`Вилучити`,removeDescription:`Натисніть Delete, щоб вилучити тег.`}})))()}var Kt;function qt(){return(qt=e((()=>{Kt={},Kt={removeButtonLabel:`删除`,removeDescription:`按下“删除”以删除标记。`}})))()}var Jt;function Yt(){return(Yt=e((()=>{Jt={},Jt={removeButtonLabel:`移除`,removeDescription:`按 Delete 鍵以移除標記。`}})))()}var Xt;function Zt(){return(Zt=e((()=>{Xe(),Ze(),Qe(),$e(),et(),tt(),nt(),rt(),it(),at(),ot(),st(),lt(),ut(),dt(),pt(),ht(),_t(),yt(),xt(),Ct(),Tt(),Dt(),kt(),jt(),Nt(),Ft(),Lt(),zt(),Vt(),Ut(),Gt(),qt(),Yt(),Xt={},Xt={"ar-AE":L,"bg-BG":R,"cs-CZ":z,"da-DK":B,"de-DE":V,"el-GR":H,"en-US":U,"es-ES":W,"et-EE":G,"fi-FI":K,"fr-FR":q,"he-IL":J,"hr-HR":ct,"hu-HU":Y,"it-IT":X,"ja-JP":ft,"ko-KR":mt,"lt-LT":gt,"lv-LV":vt,"nb-NO":bt,"nl-NL":St,"pl-PL":wt,"pt-BR":Et,"pt-PT":Ot,"ro-RO":At,"ru-RU":Mt,"sk-SK":Pt,"sl-SI":It,"sr-SP":Rt,"sv-SE":Bt,"tr-TR":Ht,"uk-UA":Wt,"zh-CN":Kt,"zh-TW":Jt}})))()}function Qt(e){return e&&e.__esModule?e.default:e}function $t(e,t,n){let{item:r}=e,i=_e(Qt(Xt),`@react-aria/tag`),a=s(),{onRemove:o}=F.get(t)||{},{rowProps:c,gridCellProps:l,...u}=Ge({node:r},t,n);delete c.onKeyDownCapture;let{descriptionProps:f,...p}=u,h=t.disabledKeys.has(r.key)||r.props.isDisabled,g=e=>{if(e.key===`Delete`||e.key===`Backspace`){if(h)return;e.preventDefault(),t.selectionManager.isSelected(r.key)?o?.(new Set(t.selectionManager.selectedKeys)):o?.(new Set([r.key]))}},_=m();_===`virtual`&&typeof window<`u`&&`ontouchstart`in window&&(_=`pointer`);let v=o&&(_===`keyboard`||_===`virtual`)?i.format(`removeDescription`):``,y=ue(v),b=r.key===t.selectionManager.focusedKey,x=t.selectionManager.focusedKey!=null,S=-1;h||!b&&x||(S=0);let C=E(r.props),w=ee(r.props),{focusableProps:T}=be({isDisabled:h},n);return{removeButtonProps:{"aria-label":i.format(`removeButtonLabel`),"aria-labelledby":`${a} ${c.id}`,isDisabled:h,id:a,onPress:()=>o?o(new Set([r.key])):null,excludeFromTabOrder:!0},rowProps:d(T,c,C,w,{tabIndex:S,onKeyDown:o?g:void 0,"aria-describedby":y[`aria-describedby`]}),gridCellProps:d(l,{"aria-errormessage":e[`aria-errormessage`],"aria-label":e[`aria-label`]}),...p,allowsRemoving:!!o}}function en(){return(en=e((()=>{I(),Zt(),l(),le(),T(),D(),c(),h(),ye(),Je(),ve()})))()}var tn,nn,Z,rn;function an(){return(an=e((()=>{S(),tn=a(),nn=w(),Z=(0,tn.createContext)(null),rn=w()})))()}function on(e){let t=[`isPressed`,`preventFocusOnPress`,`shouldCancelOnPointerExit`,`allowTextSelectionOnPress`,`onPress`,`onPressStart`,`onPressEnd`,`onPressChange`,`onPressUp`].some(t=>t in e)?`button`:void 0,{pressProps:n,isPressed:r}=ne(e);return{pressProps:{...n,role:t},isPressed:r}}function sn(){return(sn=e((()=>{te()})))()}var Q,cn;function ln(){return(ln=e((()=>{r(),me(),Q=i.div`
  ${pe.Bold}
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
`,cn=i.div`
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
`})))()}var un;function dn(){return(dn=e((()=>{S(),un=w()})))()}function fn(...e){let[t,n]=x(un,e[0],e[1]);if(e.length===2)return(0,$.jsx)(gn,{...t,ref:n,allowsRemoving:!!t.onRemove});let r=e[2];return(0,$.jsx)(pn,{item:r,itemRef:n,...t})}function pn(e){let{item:t}=e,n=p(e.itemRef),r=(0,mn.useContext)(Z),{rowProps:i,gridCellProps:a,removeButtonProps:o,allowsRemoving:s,isFocused:c,isSelected:l}=$t(e,r,n),{focusProps:u,isFocusVisible:f}=Ce({within:!0}),m=r.disabledKeys.has(t.key),h=fe({componentClassName:`aje-chip`,values:{isSelected:l,isFocusVisible:f,isFocused:c},...e}),{linkProps:g}=Me(e,n),_=d(i,u,e.href?g:{});return(0,$.jsx)(cn,{ref:n,as:e.href?`a`:`div`,..._,...h,...E(e),children:(0,$.jsxs)(Q,{...a,children:[h.children,s&&(0,$.jsx)(Oe,{icon:`close`,size:`small`,variant:`chip`,...d(o,{isDisabled:m})})]})})}var mn,$,hn,gn;function _n(){return(_n=e((()=>{mn=t(a(),1),T(),c(),u(),en(),ie(),je(),De(),sn(),we(),C(),de(),an(),ln(),dn(),$=n(),hn=O(`item`,fn),gn=mn.forwardRef(function(e,t){let{className:n,variant:r,onRemove:i,isDisabled:a,children:o,allowsRemoving:s=!1,...c}=e,{pressProps:l}=on(c),{linkProps:u}=Me(e,t),f=fe({componentClassName:`aje-chip`,values:{isSelected:!1,isFocusVisible:!1,isFocused:!1},...e}),p=d({"aria-disabled":a||void 0},l,e.href?u:{});return(0,$.jsx)(cn,{as:e.href?`a`:`div`,ref:t,...p,...f,...E(e),children:(0,$.jsxs)(Q,{children:[f.children,s&&(0,$.jsx)(Oe,{icon:`close`,size:`small`,variant:`chip`,isDisabled:a,onPress:i})]})})})})))()}export{rn as a,Ye as c,nn as i,I as l,fn as n,Z as o,_n as r,an as s,hn as t};