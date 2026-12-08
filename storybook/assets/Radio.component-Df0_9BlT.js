import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as n,X as r,Y as i,d as a,u as o,zt as s}from"./iframe-ByPTNf3W.js";import{c,i as l,l as u,r as d}from"./useObjectRef-BWqxJfWJ.js";import{a as f,r as p}from"./FocusScope-CvuwmMPr.js";import{n as m,t as h}from"./filterDOMProps-PICRmxyX.js";import{n as g,t as _}from"./usePress-D_fg5ASv.js";import{n as v,t as y}from"./useFormReset-CdX5s4y4.js";import{n as b,r as x}from"./useRenderProps-BrVrUkVP.js";import{n as S,t as C}from"./mixins-BVFhmLJG.js";import{t as w}from"./utils-5vOevDDd.js";import{n as T,t as E}from"./context-qoaq4r8Z.js";import{i as ee,n as te}from"./useFocusable-DckABfOx.js";import{n as ne,t as re}from"./useFocusWithin-CfQC61O2.js";import{n as ie,t as ae}from"./useField-DBbjXYyY.js";import{n as oe,r as se}from"./Loading.context-zYpUIEop.js";import{n as ce,r as le}from"./useFormValidationState-DATqeYDm.js";import{n as ue,t as D}from"./Label.component-Dt1lUqz6.js";import{n as O,t as k}from"./Message.component-BDh3tx5F.js";import{n as A,t as j}from"./ErrorMessage.component-NGnIbKYx.js";import{n as de,t as fe}from"./SkeletonLoader.component-Bh0QZ25n.js";import{n as pe,t as me}from"./useFormValidation-DJz_C0kF.js";import{a as he,i as ge,t as _e}from"./Inputs.styles-5YERSzcp.js";import{n as ve,t as ye}from"./RequiredMarker-LVOITJCQ.js";function be(e){let t=(0,M.useMemo)(()=>e.name||`radio-group-${N}-${++P}`,[e.name]),[n,r]=o(e.value,e.defaultValue??null,e.onChange),[i,a]=(0,M.useState)(null),s=ce({...e,value:n}),c=t=>{!e.isReadOnly&&!e.isDisabled&&(r(t),s.commitValidation())},l=s.displayValidation.isInvalid;return{...s,name:t,selectedValue:n,setSelectedValue:c,lastFocusedValue:i,setLastFocusedValue:a,isDisabled:e.isDisabled||!1,isReadOnly:e.isReadOnly||!1,isRequired:e.isRequired||!1,validationState:e.validationState||(l?`invalid`:null),isInvalid:l}}var M,N,P;function F(){return(F=e((()=>{le(),a(),M=s(),N=Math.round(Math.random()*1e10),P=0})))()}var I;function L(){return(L=e((()=>{I=new WeakMap})))()}function xe(e,t,n){let{value:r,children:i,"aria-label":a,"aria-labelledby":o}=e,s=e.isDisabled||t.isDisabled;i==null&&a==null&&o==null&&console.warn(`If you do not provide children, you must specify an aria-label for accessibility`);let c=t.selectedValue===r,l=e=>{e.stopPropagation(),t.setSelectedValue(r)},{pressProps:u,isPressed:f}=_({isDisabled:s}),{pressProps:p,isPressed:m}=_({isDisabled:s,onPress(){var e;t.setSelectedValue(r),(e=n.current)==null||e.focus()}}),{focusableProps:g}=te(d(e,{onFocus:()=>t.setLastFocusedValue(r)}),n),v=d(u,g),b=h(e,{labelable:!0}),x=-1;t.selectedValue==null?(t.lastFocusedValue===r||t.lastFocusedValue==null)&&(x=0):t.selectedValue===r&&(x=0),s&&(x=void 0);let{name:S,descriptionId:C,errorMessageId:w,validationBehavior:T}=I.get(t);return y(n,t.selectedValue,t.setSelectedValue),me({validationBehavior:T},t,n),{labelProps:d(p,{onClick:e=>e.preventDefault()}),inputProps:d(b,{...v,type:`radio`,name:S,tabIndex:x,disabled:s,required:t.isRequired&&T===`native`,checked:c,value:r,onChange:l,"aria-describedby":[e[`aria-describedby`],t.isInvalid?w:null,C].filter(Boolean).join(` `)||void 0}),isDisabled:s,isSelected:c,isPressed:f||m}}function R(){return(R=e((()=>{L(),l(),m(),v(),g(),ee(),pe()})))()}function Se(e,t){let{name:n,isReadOnly:r,isRequired:i,isDisabled:a,orientation:o=`vertical`,validationBehavior:s=`aria`}=e,{direction:l}=E(),{isInvalid:u,validationErrors:f,validationDetails:m}=t.displayValidation,{labelProps:g,fieldProps:_,descriptionProps:v,errorMessageProps:y}=ae({...e,labelElementType:`span`,isInvalid:t.isInvalid,errorMessage:e.errorMessage||f}),b=h(e,{labelable:!0}),{focusWithinProps:x}=re({onBlurWithin(n){var r;(r=e.onBlur)==null||r.call(e,n),t.selectedValue||t.setLastFocusedValue(null)},onFocusWithin:e.onFocus,onFocusWithinChange:e.onFocusChange}),S=e=>{let n;switch(e.key){case`ArrowRight`:n=l===`rtl`&&o!==`vertical`?`prev`:`next`;break;case`ArrowLeft`:n=l===`rtl`&&o!==`vertical`?`next`:`prev`;break;case`ArrowDown`:n=`next`;break;case`ArrowUp`:n=`prev`;break;default:return}e.preventDefault();let r=p(e.currentTarget,{from:e.target}),i;n===`next`?(i=r.nextNode(),i||=(r.currentNode=e.currentTarget,r.firstChild())):(i=r.previousNode(),i||=(r.currentNode=e.currentTarget,r.lastChild())),i&&(i.focus(),t.setSelectedValue(i.value))},C=c(n);return I.set(t,{name:C,descriptionId:v.id,errorMessageId:y.id,validationBehavior:s}),{radioGroupProps:d(b,{role:`radiogroup`,onKeyDown:S,"aria-invalid":t.isInvalid||void 0,"aria-errormessage":e[`aria-errormessage`],"aria-readonly":r||void 0,"aria-required":i||void 0,"aria-disabled":a||void 0,"aria-orientation":o,..._,...x}),labelProps:g,descriptionProps:v,errorMessageProps:y,isInvalid:u,validationErrors:f,validationDetails:m}}function z(){return(z=e((()=>{L(),m(),u(),l(),f(),ie(),ne(),T()})))()}var B,V;function H(){return(H=e((()=>{B=t(s(),1),V=B.createContext(null)})))()}var U,W,G,K,q;function J(){return(J=e((()=>{r(),C(),de(),U=i.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,W=i(fe)`
  width: 160px;
  height: var(--radio-label-height);
  display: block;
`,G=i.label`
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
`,K=i.div`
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
`,q=i.fieldset`
  padding: 0;
  border: none;

  &[data-disabled] {
    opacity: 0.5;
  }

  ${K} + ${K} {
    margin-top: 12px;
  }
`})))()}function Ce(e){let{label:t,message:n,error:r}=e,i=be(e),{radioGroupProps:a,labelProps:o,descriptionProps:s,errorMessageProps:c}=Se(e,i),{isLoading:l,loadingLabel:u}=se(e),d=x({componentClassName:`aje-radio-group`,...e,values:{isDisabled:i.isDisabled,isInvalid:i.isInvalid,isReadOnly:i.isReadOnly,isRequired:i.isRequired},selectors:{"data-disabled":i.isDisabled,"data-invalid":i.isInvalid,"data-readonly":i.isReadOnly,"data-required":i.isRequired}});return l?(0,Y.jsxs)(q,{...a,...d,name:e.name,children:[(0,Y.jsx)(D,{as:`legend`,...o,children:t}),(0,Y.jsx)(U,{children:Array.from({length:X}).map((e,t)=>(0,Y.jsx)(W,{title:t===0?u:void 0,children:(0,Y.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`4`,ry:`4`})},t))})]}):(0,Y.jsxs)(q,{...a,...d,name:e.name,children:[(0,Y.jsxs)(D,{as:`legend`,...o,children:[t,i.isRequired&&(0,Y.jsx)(ye,{}),n&&(0,Y.jsx)(k,{...s,children:n}),r&&i.isInvalid&&(0,Y.jsx)(j,{...c,isInvalid:!0,children:r})]}),(0,Y.jsx)(V.Provider,{value:i,children:d.children})]})}var Y,X;function Z(){return(Z=e((()=>{F(),z(),H(),J(),ue(),A(),O(),b(),ve(),oe(),Y=n(),X=3})))()}function we(e){let{message:t,error:n}=e,r=(0,Q.useRef)(null),i=(0,Q.useContext)(V);if(!i)throw Error(`Radio components must be rendered within a RadioGroup`);let{inputProps:a,labelProps:o,...s}=xe({...e,children:!0},i,r),{direction:l}=E(),u=c(a.id),d=c(),f=c(),p=[a[`aria-describedby`],t?d:void 0,n?f:void 0].filter(Boolean).join(` `)||void 0,m=x({componentClassName:`aje-radio`,...e,values:s,selectors:{"data-selected":s.isSelected,"data-disabled":s.isDisabled,"data-pressed":s.isPressed}});return(0,$.jsxs)(K,{$rtl:l===`rtl`,...m,children:[(0,$.jsx)(_e,{...a,id:u,"aria-describedby":p}),(0,$.jsx)(G,{...o,htmlFor:u,className:`aje-checkbox__label`,$rtl:l===`rtl`,children:m.children}),(t||n)&&(0,$.jsxs)(ge,{$prefix:`radio`,$rtl:l===`rtl`,children:[t&&(0,$.jsx)(k,{id:d,children:t}),n&&(0,$.jsx)(j,{id:f,isInvalid:!0,children:n})]})]})}var Q,$;function Te(){return(Te=e((()=>{Q=s(),R(),T(),u(),he(),H(),J(),A(),O(),b(),$=n()})))()}export{Z as i,Te as n,Ce as r,we as t};