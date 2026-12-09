import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as n,X as r,Y as i,d as a,u as o,zt as s}from"./iframe-okUocIUP.js";import{c,i as l,l as u,r as d}from"./useObjectRef-COp8M_T1.js";import{a as f,r as p}from"./FocusScope-BNkd-Osu.js";import{n as m,t as h}from"./filterDOMProps-PICRmxyX.js";import{n as g,t as _}from"./usePress-c4-rNnL1.js";import{n as v,t as y}from"./useFormReset-6bhHxeDP.js";import{n as b,r as x}from"./useRenderProps-0glOG9fM.js";import{n as S,t as C}from"./mixins-BFRkMRSx.js";import{t as w}from"./utils-5vOevDDd.js";import{n as T,t as ee}from"./context-CbEunKlA.js";import{i as te,n as ne}from"./useFocusable-BRwRnLVb.js";import{n as re,t as ie}from"./useFocusWithin-DmmOlzOc.js";import{n as ae,t as oe}from"./useField-DZ-004R0.js";import{n as se,r as ce}from"./Loading.context-BYqEE7YY.js";import{n as le,r as ue}from"./useFormValidationState-GObqxkAb.js";import{n as de,t as E}from"./Label.component-o6HjDE1v.js";import{n as D,t as O}from"./Message.component-ByZr3GFB.js";import{n as k,t as A}from"./ErrorMessage.component-CMTPM-qL.js";import{n as fe,t as pe}from"./SkeletonLoader.component-BTnEVw3F.js";import{n as me,t as he}from"./useFormValidation-PXQ5YrLm.js";import{a as ge,i as _e,t as ve}from"./Inputs.styles-DvH0-gVZ.js";import{n as ye,t as be}from"./RequiredMarker-B_pe4M68.js";function xe(e){let t=(0,j.useMemo)(()=>e.name||`radio-group-${M}-${++N}`,[e.name]),[n,r]=o(e.value,e.defaultValue??null,e.onChange),[i,a]=(0,j.useState)(null),s=le({...e,value:n}),c=t=>{!e.isReadOnly&&!e.isDisabled&&(r(t),s.commitValidation())},l=s.displayValidation.isInvalid;return{...s,name:t,selectedValue:n,setSelectedValue:c,lastFocusedValue:i,setLastFocusedValue:a,isDisabled:e.isDisabled||!1,isReadOnly:e.isReadOnly||!1,isRequired:e.isRequired||!1,validationState:e.validationState||(l?`invalid`:null),isInvalid:l}}var j,M,N;function P(){return(P=e((()=>{ue(),a(),j=s(),M=Math.round(Math.random()*1e10),N=0})))()}var F;function I(){return(I=e((()=>{F=new WeakMap})))()}function Se(e,t,n){let{value:r,children:i,"aria-label":a,"aria-labelledby":o}=e,s=e.isDisabled||t.isDisabled;i==null&&a==null&&o==null&&console.warn(`If you do not provide children, you must specify an aria-label for accessibility`);let c=t.selectedValue===r,l=e=>{e.stopPropagation(),t.setSelectedValue(r)},{pressProps:u,isPressed:f}=_({isDisabled:s}),{pressProps:p,isPressed:m}=_({isDisabled:s,onPress(){var e;t.setSelectedValue(r),(e=n.current)==null||e.focus()}}),{focusableProps:g}=ne(d(e,{onFocus:()=>t.setLastFocusedValue(r)}),n),v=d(u,g),b=h(e,{labelable:!0}),x=-1;t.selectedValue==null?(t.lastFocusedValue===r||t.lastFocusedValue==null)&&(x=0):t.selectedValue===r&&(x=0),s&&(x=void 0);let{name:S,descriptionId:C,errorMessageId:w,validationBehavior:T}=F.get(t);return y(n,t.selectedValue,t.setSelectedValue),he({validationBehavior:T},t,n),{labelProps:d(p,{onClick:e=>e.preventDefault()}),inputProps:d(b,{...v,type:`radio`,name:S,tabIndex:x,disabled:s,required:t.isRequired&&T===`native`,checked:c,value:r,onChange:l,"aria-describedby":[e[`aria-describedby`],t.isInvalid?w:null,C].filter(Boolean).join(` `)||void 0}),isDisabled:s,isSelected:c,isPressed:f||m}}function L(){return(L=e((()=>{I(),l(),m(),v(),g(),te(),me()})))()}function Ce(e,t){let{name:n,isReadOnly:r,isRequired:i,isDisabled:a,orientation:o=`vertical`,validationBehavior:s=`aria`}=e,{direction:l}=ee(),{isInvalid:u,validationErrors:f,validationDetails:m}=t.displayValidation,{labelProps:g,fieldProps:_,descriptionProps:v,errorMessageProps:y}=oe({...e,labelElementType:`span`,isInvalid:t.isInvalid,errorMessage:e.errorMessage||f}),b=h(e,{labelable:!0}),{focusWithinProps:x}=ie({onBlurWithin(n){var r;(r=e.onBlur)==null||r.call(e,n),t.selectedValue||t.setLastFocusedValue(null)},onFocusWithin:e.onFocus,onFocusWithinChange:e.onFocusChange}),S=e=>{let n;switch(e.key){case`ArrowRight`:n=l===`rtl`&&o!==`vertical`?`prev`:`next`;break;case`ArrowLeft`:n=l===`rtl`&&o!==`vertical`?`next`:`prev`;break;case`ArrowDown`:n=`next`;break;case`ArrowUp`:n=`prev`;break;default:return}e.preventDefault();let r=p(e.currentTarget,{from:e.target}),i;n===`next`?(i=r.nextNode(),i||=(r.currentNode=e.currentTarget,r.firstChild())):(i=r.previousNode(),i||=(r.currentNode=e.currentTarget,r.lastChild())),i&&(i.focus(),t.setSelectedValue(i.value))},C=c(n);return F.set(t,{name:C,descriptionId:v.id,errorMessageId:y.id,validationBehavior:s}),{radioGroupProps:d(b,{role:`radiogroup`,onKeyDown:S,"aria-invalid":t.isInvalid||void 0,"aria-errormessage":e[`aria-errormessage`],"aria-readonly":r||void 0,"aria-required":i||void 0,"aria-disabled":a||void 0,"aria-orientation":o,..._,...x}),labelProps:g,descriptionProps:v,errorMessageProps:y,isInvalid:u,validationErrors:f,validationDetails:m}}function R(){return(R=e((()=>{I(),m(),u(),l(),f(),ae(),re(),T()})))()}var z,B;function V(){return(V=e((()=>{z=t(s(),1),B=z.createContext(null)})))()}var H,U,W,G,K;function q(){return(q=e((()=>{r(),C(),fe(),H=i.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,U=i(pe)`
  width: 160px;
  height: var(--radio-label-height);
  display: block;
`,W=i.label`
  ${S.Regular}
  display: inline-block;
  cursor: pointer;
  position: relative;
  line-height: 1.5;

  font-size: var(--radio-label-font-size);
  color: var(--radio-text-clr);
  min-height: var(--radio-label-height);

  ${w({ltr:`padding-left: calc(var(--radio-size) + var(--radio-label-spacing));`,rtl:`padding-right: calc(var(--radio-size) + var(--radio-label-spacing));`})}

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
    ${w({ltr:`left: 2px`,rtl:`right: 2px`})}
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
    ${w({ltr:`left: 7px`,rtl:`right: 7px`})};
  }
`,G=i.div`
  ${S.ToggleInputLike(W)}

  &[data-selected] .aje-checkbox__label {
    &:before {
      border-color: var(--radio-checked);
    }
    &:after {
      display: block;
      background-color: var(--radio-checked);
    }
  }

  &[data-disabled] ${W}:after, &[data-disabled] ${W} {
    cursor: auto;
    opacity: 0.5;
  }
`,K=i.fieldset`
  padding: 0;
  border: none;

  &[data-disabled] {
    opacity: 0.5;
  }

  ${G} + ${G} {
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

    ${G} + ${G} {
      margin-top: 0;
    }

    ${H} {
      flex-direction: row;
      flex-wrap: wrap;
      column-gap: 24px;
    }
  }
`})))()}function we(e){let{label:t,message:n,error:r}=e,i=xe(e),{radioGroupProps:a,labelProps:o,descriptionProps:s,errorMessageProps:c}=Ce(e,i),{isLoading:l,loadingLabel:u}=ce(e),d=x({componentClassName:`aje-radio-group`,...e,values:{isDisabled:i.isDisabled,isInvalid:i.isInvalid,isReadOnly:i.isReadOnly,isRequired:i.isRequired},selectors:{"data-disabled":i.isDisabled,"data-invalid":i.isInvalid,"data-readonly":i.isReadOnly,"data-required":i.isRequired}});return l?(0,J.jsxs)(K,{...a,...d,name:e.name,children:[(0,J.jsx)(E,{as:`legend`,...o,children:t}),(0,J.jsx)(H,{children:Array.from({length:Y}).map((e,t)=>(0,J.jsx)(U,{title:t===0?u:void 0,children:(0,J.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`4`,ry:`4`})},t))})]}):(0,J.jsxs)(K,{...a,...d,name:e.name,children:[(0,J.jsxs)(E,{as:`legend`,...o,children:[t,i.isRequired&&(0,J.jsx)(be,{}),n&&(0,J.jsx)(O,{...s,children:n}),r&&i.isInvalid&&(0,J.jsx)(A,{...c,isInvalid:!0,children:r})]}),(0,J.jsx)(B.Provider,{value:i,children:d.children})]})}var J,Y;function X(){return(X=e((()=>{P(),R(),V(),q(),de(),k(),D(),b(),ye(),se(),J=n(),Y=3})))()}function Te(e){let{message:t,error:n}=e,r=(0,Z.useRef)(null),i=(0,Z.useContext)(B);if(!i)throw Error(`Radio components must be rendered within a RadioGroup`);let{inputProps:a,labelProps:o,...s}=Se({...e,children:!0},i,r),{direction:l}=ee(),u=c(a.id),d=c(),f=c(),p=[a[`aria-describedby`],t?d:void 0,n?f:void 0].filter(Boolean).join(` `)||void 0,m=x({componentClassName:`aje-radio`,...e,values:s,selectors:{"data-selected":s.isSelected,"data-disabled":s.isDisabled,"data-pressed":s.isPressed}});return(0,Q.jsxs)(G,{$rtl:l===`rtl`,...m,children:[(0,Q.jsx)(ve,{...a,id:u,"aria-describedby":p}),(0,Q.jsx)(W,{...o,htmlFor:u,className:`aje-checkbox__label`,$rtl:l===`rtl`,children:m.children}),(t||n)&&(0,Q.jsxs)(_e,{$prefix:`radio`,$rtl:l===`rtl`,children:[t&&(0,Q.jsx)(O,{id:d,children:t}),n&&(0,Q.jsx)(A,{id:f,isInvalid:!0,children:n})]})]})}var Z,Q;function $(){return($=e((()=>{Z=s(),L(),T(),u(),ge(),V(),q(),k(),D(),b(),Q=n()})))()}export{X as i,$ as n,we as r,Te as t};