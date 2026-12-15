import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as n,X as r,Y as i,zt as a}from"./iframe-CiXN9F_S.js";import{n as o,r as s}from"./useRenderProps-DdqNPKZ6.js";import{n as c,t as l}from"./mixins-TmytCCy_.js";import{n as u,r as d}from"./Loading.context-CY8P8d2V.js";import{n as f,t as p}from"./Label.component-Bsd9wKF5.js";import{n as m,t as h}from"./Message.component-CqIkAhxQ.js";import{n as g,t as _}from"./ErrorMessage.component-Bp6UNgEB.js";import{n as v,t as y}from"./SkeletonLoader.component-ctdeOmzC.js";import{r as b,t as x}from"./util-D8INCYSa.js";var S,C,w,T;function E(){return(E=e((()=>{r(),l(),v(),S=i.div`
  ${c.FieldStatus}
`,C=i.div`
  position: relative;
  display: inline-block;

  &::after {
    content: "\\E5C5";
    font-family: "Material Icons";
    position: absolute;
    right: 8px;
    bottom: 8px;
    font-size: 2.4rem;
    line-height: 1;
    color: var(--icon-clr-secondary);
    pointer-events: none;
  }
`,w=i.select`
  ${c.Regular}
  --input-width-sm: 120px;
  --input-width-md: 240px;
  --input-width-lg: 360px;

  ${c.Border(`input`)}
  background-color: var(--background-clr);
  min-height: 40px;
  width: 100%;
  padding: 10px 40px 10px 12px;
  font-size: 1.6rem;
  line-height: 1;
  color: var(--text-clr);
  -webkit-appearance: none;
  -moz-appearance: none;
  &::-ms-expand {
    display: none;
  }

  &:focus {
    border-color: var(--border-clr-focus);
    outline: var(--input-outline);
  }
`,T=i(y)`
  ${c.SizingX}
  display: block;
  max-width: 100%;
  height: var(--input-height, 40px);
`})))()}var D,O,k;function A(){return(A=e((()=>{D=t(a(),1),x(),E(),u(),g(),f(),m(),o(),O=n(),k=D.forwardRef((e,t)=>{let[n,r,i]=b(`select`,[`select`,`message`,`error`]),{children:a,onChange:o,size:c=`medium`,label:l,error:u,message:f,isDisabled:m=!1,isRequired:g=!1,isInvalid:v=!1,className:y,id:x=n,isLoading:E,loadingLabel:D,...k}=e,{isLoading:A,loadingLabel:j}=d(e),M=s({componentClassName:`aje-input__select`,...e,selectors:{"data-disabled":m,"data-required":g,"data-invalid":v}});return(0,O.jsxs)(S,{...M,children:[l&&(0,O.jsx)(p,{htmlFor:x,children:l}),f&&(0,O.jsx)(h,{id:r,children:f}),A?(0,O.jsx)(T,{className:`is-${c}`,title:j,children:(0,O.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`var(--input-border-radius)`,ry:`var(--input-border-radius)`})}):(0,O.jsx)(C,{children:(0,O.jsx)(w,{id:x,disabled:m,required:g,"aria-invalid":v||void 0,"aria-describedby":v&&u?i:r,onChange:e=>o?.(e.target.value),ref:t,...k,children:M.children})}),v&&u&&(0,O.jsx)(_,{id:i,isInvalid:!0,children:u})]})})})))()}export{A as n,k as t};