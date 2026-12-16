import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{J as n,Rt as r,St as i,Y as a,d as o,u as s}from"./iframe-DUNBFU4O.js";import{c,i as l,l as u,r as d}from"./useObjectRef-Dhcn8TrO.js";import{a as f,r as p}from"./FocusScope-DfgbNdS4.js";import{n as m,t as h}from"./filterDOMProps-PICRmxyX.js";import{n as g,t as _}from"./usePress-EziCJ6Zi.js";import{n as v,t as y}from"./useFormReset-DFXUKTiF.js";import{a as b,o as x}from"./useRenderProps-2LAoq84S.js";import{n as S,t as C}from"./mixins-D2HhGFvx.js";import{n as w,t as T}from"./useField-Cl3uADma.js";import{n as ee,t as E}from"./context-D7yA4U8a.js";import{t as D}from"./utils-5vOevDDd.js";import{i as te,n as ne}from"./useFocusable-DXGInEy-.js";import{n as re,t as ie}from"./useFocusWithin-CSgnZECu.js";import{n as ae,r as oe}from"./Loading.context-DzRdZ9fG.js";import{n as se,r as ce}from"./useFormValidationState-B4Ruzyuq.js";import{n as le,t as ue}from"./Label.component-C9drc73B.js";import{n as O,t as k}from"./Message.component-Bl1FM7re.js";import{n as A,t as j}from"./ErrorMessage.component-DuBzRW-F.js";import{n as de,t as fe}from"./SkeletonLoader.component-j9uJ-P7O.js";import{n as pe,t as me}from"./useFormValidation-Bg_14wqD.js";import{a as he,i as ge,n as _e,r as ve,t as ye}from"./RequiredMarker-BglHuhAT.js";function be(e){let t=(0,M.useMemo)(()=>e.name||`radio-group-${N}-${++P}`,[e.name]),[n,r]=s(e.value,e.defaultValue??null,e.onChange),[i,a]=(0,M.useState)(null),o=se({...e,value:n}),c=t=>{!e.isReadOnly&&!e.isDisabled&&(r(t),o.commitValidation())},l=o.displayValidation.isInvalid;return{...o,name:t,selectedValue:n,setSelectedValue:c,lastFocusedValue:i,setLastFocusedValue:a,isDisabled:e.isDisabled||!1,isReadOnly:e.isReadOnly||!1,isRequired:e.isRequired||!1,validationState:e.validationState||(l?`invalid`:null),isInvalid:l}}var M,N,P;function F(){return(F=e((()=>{ce(),o(),M=r(),N=Math.round(Math.random()*1e10),P=0})))()}var I;function L(){return(L=e((()=>{I=new WeakMap})))()}function xe(e,t,n){let{value:r,children:i,"aria-label":a,"aria-labelledby":o}=e,s=e.isDisabled||t.isDisabled;i==null&&a==null&&o==null&&console.warn(`If you do not provide children, you must specify an aria-label for accessibility`);let c=t.selectedValue===r,l=e=>{e.stopPropagation(),t.setSelectedValue(r)},{pressProps:u,isPressed:f}=_({isDisabled:s}),{pressProps:p,isPressed:m}=_({isDisabled:s,onPress(){var e;t.setSelectedValue(r),(e=n.current)==null||e.focus()}}),{focusableProps:g}=ne(d(e,{onFocus:()=>t.setLastFocusedValue(r)}),n),v=d(u,g),b=h(e,{labelable:!0}),x=-1;t.selectedValue==null?(t.lastFocusedValue===r||t.lastFocusedValue==null)&&(x=0):t.selectedValue===r&&(x=0),s&&(x=void 0);let{name:S,descriptionId:C,errorMessageId:w,validationBehavior:T}=I.get(t);return y(n,t.selectedValue,t.setSelectedValue),me({validationBehavior:T},t,n),{labelProps:d(p,{onClick:e=>e.preventDefault()}),inputProps:d(b,{...v,type:`radio`,name:S,tabIndex:x,disabled:s,required:t.isRequired&&T===`native`,checked:c,value:r,onChange:l,"aria-describedby":[e[`aria-describedby`],t.isInvalid?w:null,C].filter(Boolean).join(` `)||void 0}),isDisabled:s,isSelected:c,isPressed:f||m}}function R(){return(R=e((()=>{L(),l(),m(),v(),g(),te(),pe()})))()}function Se(e,t){let{name:n,isReadOnly:r,isRequired:i,isDisabled:a,orientation:o=`vertical`,validationBehavior:s=`aria`}=e,{direction:l}=E(),{isInvalid:u,validationErrors:f,validationDetails:m}=t.displayValidation,{labelProps:g,fieldProps:_,descriptionProps:v,errorMessageProps:y}=T({...e,labelElementType:`span`,isInvalid:t.isInvalid,errorMessage:e.errorMessage||f}),b=h(e,{labelable:!0}),{focusWithinProps:x}=ie({onBlurWithin(n){var r;(r=e.onBlur)==null||r.call(e,n),t.selectedValue||t.setLastFocusedValue(null)},onFocusWithin:e.onFocus,onFocusWithinChange:e.onFocusChange}),S=e=>{let n;switch(e.key){case`ArrowRight`:n=l===`rtl`&&o!==`vertical`?`prev`:`next`;break;case`ArrowLeft`:n=l===`rtl`&&o!==`vertical`?`next`:`prev`;break;case`ArrowDown`:n=`next`;break;case`ArrowUp`:n=`prev`;break;default:return}e.preventDefault();let r=p(e.currentTarget,{from:e.target}),i;n===`next`?(i=r.nextNode(),i||=(r.currentNode=e.currentTarget,r.firstChild())):(i=r.previousNode(),i||=(r.currentNode=e.currentTarget,r.lastChild())),i&&(i.focus(),t.setSelectedValue(i.value))},C=c(n);return I.set(t,{name:C,descriptionId:v.id,errorMessageId:y.id,validationBehavior:s}),{radioGroupProps:d(b,{role:`radiogroup`,onKeyDown:S,"aria-invalid":t.isInvalid||void 0,"aria-errormessage":e[`aria-errormessage`],"aria-readonly":r||void 0,"aria-required":i||void 0,"aria-disabled":a||void 0,"aria-orientation":o,..._,...x}),labelProps:g,descriptionProps:v,errorMessageProps:y,isInvalid:u,validationErrors:f,validationDetails:m}}function z(){return(z=e((()=>{L(),m(),u(),l(),f(),w(),re(),ee()})))()}var B,V;function H(){return(H=e((()=>{B=t(r(),1),V=B.createContext(null)})))()}var U,W,G,K,q;function J(){return(J=e((()=>{a(),C(),de(),U=n.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,W=n(fe)`
  width: 160px;
  height: var(--radio-label-height);
  display: block;
`,G=n.label`
  ${S.Regular}
  display: inline-block;
  cursor: pointer;
  position: relative;
  line-height: 1.5;

  font-size: var(--radio-label-font-size);
  color: var(--radio-text-clr);
  min-height: var(--radio-label-height);

  ${D({ltr:`padding-left: calc(var(--radio-size) + var(--radio-label-spacing));`,rtl:`padding-right: calc(var(--radio-size) + var(--radio-label-spacing));`})}

  /* :before contains the box in the "radio" */
  &:before {
    content: "";
    position: absolute;
    top: 2px;
    width: var(--radio-size);
    height: var(--radio-size);
    box-sizing: border-box;
    background-color: var(--radio-bg-clr);
    ${S.Border(`radio`)}
    ${D({ltr:`left: 2px`,rtl:`right: 2px`})}
  }

  /* :after contains the checkmark in the "radio" */
  &:after {
    content: "";
    position: absolute;
    display: none;
    top: 7px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    ${D({ltr:`left: 7px`,rtl:`right: 7px`})};
  }
`,K=n.div`
  ${S.ToggleInputLike(G)}

  &[data-selected] .aje-checkbox__label {
    &:before {
      border-color: var(--radio-checked);
    }
    &:after {
      display: block;
      background-color: var(--radio-checked);
    }
  }

  &[data-disabled] ${G}:after, &[data-disabled] ${G} {
    cursor: auto;
    opacity: 0.5;
  }
`,q=n.fieldset`
  padding: 0;
  border: none;

  &[data-disabled] {
    opacity: 0.5;
  }

  ${K} + ${K} {
    margin-top: 12px;
  }

  /* orientation="horizontal": the radios in a row, wrapping when they don't
   * fit. The legend (label, message and error) isn't a flex item, so it
   * stays above them. */
  &[aria-orientation="horizontal"] {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    column-gap: 24px;
    row-gap: 12px;

    ${K} + ${K} {
      margin-top: 0;
    }

    ${U} {
      flex-direction: row;
      flex-wrap: wrap;
      column-gap: 24px;
    }
  }
`})))()}function Ce(e){let{label:t,message:n,error:r}=e,i=be(e),{radioGroupProps:a,labelProps:o,descriptionProps:s,errorMessageProps:c}=Se(e,i),{isLoading:l,loadingLabel:u}=oe(e),d=x({componentClassName:`aje-radio-group`,...e,values:{isDisabled:i.isDisabled,isInvalid:i.isInvalid,isReadOnly:i.isReadOnly,isRequired:i.isRequired},selectors:{"data-disabled":i.isDisabled,"data-invalid":i.isInvalid,"data-readonly":i.isReadOnly,"data-required":i.isRequired}});return l?(0,Y.jsxs)(q,{...a,...d,name:e.name,children:[(0,Y.jsx)(ue,{as:`legend`,...o,children:t}),(0,Y.jsx)(U,{children:Array.from({length:X}).map((e,t)=>(0,Y.jsx)(W,{title:t===0?u:void 0,children:(0,Y.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`4`,ry:`4`})},t))})]}):(0,Y.jsxs)(q,{...a,...d,name:e.name,children:[(0,Y.jsxs)(ue,{as:`legend`,...o,children:[t,i.isRequired&&(0,Y.jsx)(ye,{}),n&&(0,Y.jsx)(k,{...s,children:n}),r&&i.isInvalid&&(0,Y.jsx)(j,{...c,isInvalid:!0,children:r})]}),(0,Y.jsx)(V.Provider,{value:i,children:d.children})]})}var Y,X;function Z(){return(Z=e((()=>{F(),z(),H(),J(),le(),A(),O(),b(),_e(),ae(),Y=i(),X=3})))()}function we(e){let{message:t,error:n}=e,r=(0,Q.useRef)(null),i=(0,Q.useContext)(V);if(!i)throw Error(`Radio components must be rendered within a RadioGroup`);let{inputProps:a,labelProps:o,...s}=xe({...e,children:!0},i,r),{direction:l}=E(),u=c(a.id),d=c(),f=c(),p=[a[`aria-describedby`],t?d:void 0,n?f:void 0].filter(Boolean).join(` `)||void 0,m=x({componentClassName:`aje-radio`,...e,values:s,selectors:{"data-selected":s.isSelected,"data-disabled":s.isDisabled,"data-pressed":s.isPressed}});return(0,$.jsxs)(K,{$rtl:l===`rtl`,...m,children:[(0,$.jsx)(ve,{...a,id:u,"aria-describedby":p}),(0,$.jsx)(G,{...o,htmlFor:u,className:`aje-checkbox__label`,$rtl:l===`rtl`,children:m.children}),(t||n)&&(0,$.jsxs)(ge,{$prefix:`radio`,$rtl:l===`rtl`,children:[t&&(0,$.jsx)(k,{id:d,children:t}),n&&(0,$.jsx)(j,{id:f,isInvalid:!0,children:n})]})]})}var Q,$;function Te(){return(Te=e((()=>{Q=r(),R(),ee(),u(),he(),H(),J(),A(),O(),b(),$=i()})))()}export{Z as i,Te as n,Ce as r,we as t};