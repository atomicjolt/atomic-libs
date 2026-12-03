import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as n,R as r,dt as i,z as a}from"./iframe-Dr8HJHax.js";import{t as o}from"./classnames-ByQ139WD.js";import{n as s,t as c}from"./mixins-598yE0wi.js";import{n as l,t as u}from"./Label.component-Coz6t06k.js";import{n as d,t as f}from"./Message.component-56w8HlWG.js";import{n as p,t as m}from"./ErrorMessage.component-CKwf98Ol.js";import{n as h,t as g}from"./TextArea.component-klLVDqER.js";import{n as _,t as v}from"./TextField.component-D0wZIkvr.js";var y;function b(){return(b=e((()=>{a(),c(),_(),y=r(v)`
  ${s.FieldStatus}

  --size-sm-x: 200px;
  --size-md-x: 300px;
  --size-lg-x: 600px;

  --size-sm-y: 100px;
  --size-md-y: 200px;
  --size-lg-y: 300px;

  &.is-small {
    width: var(--size-sm-x);
    min-height: var(--size-sm-y);
    --textara-height: calc(var(--size-sm-y) - 21px);
  }

  &.is-medium {
    width: var(--size-md-x);
    min-height: var(--size-md-y);
    --textarea-height: calc(var(--size-md-y) - 21px);
  }

  &.is-large {
    width: var(--size-lg-x);
    min-height: var(--size-lg-y);
    --textarea-height: calc(var(--size-lg-y) - 21px);
  }

  &.is-full {
    width: var(--size-full-x);
    min-height: var(--size-full-y);
    --textarea-height: calc(var(--size-full-y) - 21px);
  }

  &[data-resize="horizontal"] textarea {
    resize: horizontal;
  }

  &[data-resize="vertical"] textarea {
    resize: vertical;
  }

  &[data-resize="both"] textarea {
    resize: both;
  }
`})))()}var x,S,C,w;function T(){return(T=e((()=>{x=t(n(),1),S=t(o(),1),b(),l(),d(),h(),p(),C=i(),w=x.forwardRef(function(e,t){let{size:n=`medium`,resize:r=`both`,label:i,error:a,message:o,className:s,isDisabled:c,isInvalid:l,isRequired:d,isReadOnly:p,rows:h,cols:_,...v}=e;return(0,C.jsxs)(y,{className:(0,S.default)(`aje-input__textarea`,s),size:n,isDisabled:c,isInvalid:l,isRequired:d,isReadOnly:p,"data-resize":r===`none`?void 0:r,...v,children:[i&&(0,C.jsx)(u,{children:i}),o&&(0,C.jsx)(f,{children:o}),(0,C.jsx)(g,{ref:t,rows:h,cols:_}),(0,C.jsx)(m,{children:a})]})})})))()}export{T as n,w as t};