import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as n,R as r,dt as i,z as a}from"./iframe-C6lAKzM7.js";import{n as o,r as s}from"./useRenderProps-Du_HMM6L.js";import{n as c,t as l}from"./mixins-DSscM5IM.js";import{n as u,r as d}from"./Loading.context-BlO6NcUQ.js";import{n as f,t as p}from"./Label.component-DwnVbu0j.js";import{n as m,t as h}from"./Message.component-CmpHmzOA.js";import{n as g,t as _}from"./ErrorMessage.component-CWPVeq3I.js";import{n as v,t as y}from"./SkeletonLoader.component-DfNH0_tU.js";import{r as b,t as x}from"./util-SfwaGUcI.js";var S,C,w;function T(){return(T=e((()=>{a(),l(),v(),S=r.div`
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
`,C=r.select`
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
`,w=r(y)`
  ${c.SizingX}
  display: block;
  max-width: 100%;
  height: var(--input-height, 40px);
`})))()}var E,D,O;function k(){return(k=e((()=>{E=t(n(),1),x(),T(),u(),g(),f(),m(),o(),D=i(),O=E.forwardRef((e,t)=>{let[n,r,i]=b(`select`,[`select`,`message`,`error`]),{children:a,onChange:o,size:c=`medium`,label:l,error:u,message:f,isDisabled:m=!1,isRequired:g=!1,isInvalid:v=!1,className:y,id:x=n,isLoading:T,loadingLabel:E,...O}=e,{isLoading:k,loadingLabel:A}=d(e),j=s({componentClassName:`aje-input__select`,...e,selectors:{"data-disabled":m,"data-required":g,"data-invalid":v}});return(0,D.jsxs)(`div`,{...j,children:[l&&(0,D.jsx)(p,{htmlFor:x,children:l}),f&&(0,D.jsx)(h,{id:r,children:f}),k?(0,D.jsx)(w,{className:`is-${c}`,title:A,children:(0,D.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`var(--input-border-radius)`,ry:`var(--input-border-radius)`})}):(0,D.jsx)(S,{children:(0,D.jsx)(C,{id:x,disabled:m,required:g,"aria-invalid":v||void 0,"aria-describedby":v&&u?i:r,onChange:e=>o?.(e.target.value),ref:t,...O,children:j.children})}),v&&u&&(0,D.jsx)(_,{id:i,isInvalid:!0,children:u})]})})})))()}export{k as n,O as t};