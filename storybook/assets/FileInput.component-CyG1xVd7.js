import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as n,R as r,dt as i,z as a}from"./iframe-Dr8HJHax.js";import{c as o,i as s,l as c,r as l}from"./useObjectRef-xqt-c1C7.js";import{n as u,r as d}from"./useRenderProps-DKVCi9C1.js";import{n as f,t as p}from"./mixins-598yE0wi.js";import{n as m,t as h}from"./useFocusRing-B_K7RclW.js";import{n as g,t as _}from"./useButton-C4mSCZgM.js";import{n as v,r as y}from"./Loading.context-CX1GWtX4.js";import{n as b,t as x}from"./Message.component-56w8HlWG.js";import{n as S,t as C}from"./ErrorMessage.component-CKwf98Ol.js";import{n as w,t as T}from"./SkeletonLoader.component-alcxd5tv.js";import{n as E,t as D}from"./FileTrigger.component-CdF-tEYX.js";import{n as O,t as k}from"./DropZone.component-DFxpVHAy.js";var A,j,M,N,P;function F(){return(F=e((()=>{a(),p(),w(),A=r(T)`
  width: 287px;
  max-width: 100%;
  height: 38px;
  display: inline-block;
`,j=r.span`
  flex: 0 1 200px;
  min-width: 0;
  min-height: 38px;
  display: inline-block;
  padding: 11px 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
`,M=r.strong`
  ${f.Bold}
  background-color: var(--background-clr-subtle);
  color: var(--text-clr-secondary);
  min-height: 38px;
  padding: 8px 16px;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  border-left: 1px solid var(--file-input-border-clr);
`,N=r.button`
  ${f.Regular}
  ${f.FocusVisible(2)}
  text-align: left;
  background-color: var(--background-clr);
  padding: 0;
  font-size: 1.6rem;
  line-height: 1;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
  display: inline-flex;
  max-width: 100%;
  align-items: center;
  overflow: hidden;
  border: 1px solid var(--file-input-border-clr);
  border-radius: 5px;
  overflow: hidden;
  background-color: none;
  padding: 0;
  color: var(--text-clr);

  &:hover {
    ${M} {
      color: var(--text-clr);
      background-color: var(--background-clr-subtle-hover);
    }
  }
`,P=r.div`
  --file-input-border-clr: var(--input-border-clr);
  max-width: 100%;

  &[data-disabled] {
    ${N} {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }
`})))()}function I(e){let{file:t,label:n,placeholder:r,isRequired:i,isDisabled:a,...o}=e,s=(0,L.useRef)(null),{buttonProps:c}=_({isDisabled:a,...o},s),{focusProps:u}=m();return(0,R.jsxs)(N,{...l(c,u),children:[(0,R.jsx)(j,{children:t?t.name:r}),(0,R.jsxs)(M,{children:[n,i&&(0,R.jsx)(`span`,{"aria-hidden":`true`,children:` *`})]})]})}var L,R,z;function B(){return(B=e((()=>{L=t(n(),1),g(),s(),c(),u(),F(),S(),b(),E(),h(),O(),v(),R=i(),z=L.forwardRef(function(e,t){let n=o(e.id),r=o(),i=o(),{file:a,onChange:s,label:c,error:l,message:u,isDisabled:f=!1,isRequired:p=!1,isInvalid:m=!1,className:h,placeholder:g=`No file selected`,size:_=`medium`,id:v=n,acceptedFileTypes:b,name:S,isLoading:w,loadingLabel:T,"aria-label":E,"aria-labelledby":O,"aria-describedby":j,"aria-details":M,...N}=e,F=[j,u?i:void 0,m&&l?r:void 0].filter(Boolean).join(` `)||void 0,{isLoading:L,loadingLabel:z}=y(e),B=d({componentClassName:`aje-input__file`,className:h,size:_,selectors:{"data-invalid":m,"data-disabled":f,"data-required":p}});return L?(0,R.jsx)(P,{...B,children:(0,R.jsx)(A,{title:z,children:(0,R.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`5`,ry:`5`})})}):(0,R.jsx)(P,{...B,...N,children:(0,R.jsx)(k,{onDrop:e=>{let t=e.items.filter(e=>e.kind===`file`);t.length>0&&t[0].getFile().then(e=>s?.(e))},children:(0,R.jsxs)(D,{ref:t,id:v,acceptedFileTypes:b,onSelect:e=>s?.(e[0]||null),name:S,children:[(0,R.jsx)(I,{file:a,label:c,placeholder:g,isRequired:p,isDisabled:f,"aria-label":E,"aria-labelledby":O,"aria-describedby":F,"aria-details":M}),u&&(0,R.jsx)(x,{id:i,children:u}),m&&l&&(0,R.jsx)(C,{id:r,isInvalid:!0,children:l})]})})})})})))()}export{B as n,z as t};