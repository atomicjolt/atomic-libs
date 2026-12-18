import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{J as n,Rt as r,St as i,Y as a}from"./iframe-CAYbBX0I.js";import{a as o,o as s,r as c}from"./useRenderProps-D3ceo-0i.js";import{n as l,t as u}from"./mixins-DJp5ayyi.js";import{n as d,r as f}from"./Loading.context-D1SDOMy8.js";import{n as p,t as m}from"./Label.component-D0eJvwij.js";import{n as h,t as g}from"./Message.component-CxMHfO0a.js";import{n as _,t as v}from"./ErrorMessage.component-_o0d6Jyy.js";import{n as y,t as b}from"./SkeletonLoader.component-DUIisp9J.js";import{r as x,t as S}from"./util-Bnt2EPz-.js";var C,w,T,E;function D(){return(D=e((()=>{a(),u(),y(),C=n.div`
  ${l.FieldStatus}
`,w=n.div`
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
`,T=n.select`
  ${l.Regular}
  --input-width-sm: 120px;
  --input-width-md: 240px;
  --input-width-lg: 360px;

  ${l.Border(`input`)}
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
`,E=n(b)`
  ${l.SizingX}
  display: block;
  max-width: 100%;
  height: var(--input-height, 40px);
`})))()}var O,k,A;function j(){return(j=e((()=>{O=t(r(),1),S(),D(),d(),_(),p(),h(),o(),k=i(),A=O.forwardRef((e,t)=>{let[n,r,i]=x(`select`,[`select`,`message`,`error`]),{children:a,onChange:o,size:l=`medium`,label:u,error:d,message:p,isDisabled:h=!1,isRequired:_=!1,isInvalid:y=!1,className:b,style:S,id:D=n,isLoading:O,loadingLabel:A,...j}=e,{isLoading:M,loadingLabel:N}=f(e),P=s({componentClassName:`aje-input__select`,size:e.size,children:a,className:e.className,style:e.style,values:c(e),selectors:{"data-disabled":h,"data-required":_,"data-invalid":y}});return(0,k.jsxs)(C,{...P,children:[u&&(0,k.jsx)(m,{htmlFor:D,children:u}),p&&(0,k.jsx)(g,{id:r,children:p}),M?(0,k.jsx)(E,{className:`is-${l}`,title:N,children:(0,k.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`var(--input-border-radius)`,ry:`var(--input-border-radius)`})}):(0,k.jsx)(w,{children:(0,k.jsx)(T,{id:D,disabled:h,required:_,"aria-invalid":y||void 0,"aria-describedby":y&&d?i:r,onChange:e=>o?.(e.target.value),ref:t,...j,children:P.children})}),y&&d&&(0,k.jsx)(v,{id:i,isInvalid:!0,children:d})]})})})))()}export{j as n,A as t};