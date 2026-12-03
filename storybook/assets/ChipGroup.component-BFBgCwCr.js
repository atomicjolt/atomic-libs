import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{R as t,dt as n,z as r}from"./iframe-C6lAKzM7.js";import{n as i,r as a}from"./Loading.context-BlO6NcUQ.js";import{n as o,t as s}from"./Label.component-DwnVbu0j.js";import{n as c,t as l}from"./Message.component-CmpHmzOA.js";import{n as u,t as d}from"./ErrorMessage.component-CWPVeq3I.js";import{n as f,t as p}from"./SkeletonLoader.component-DfNH0_tU.js";import{n as m,t as h}from"./ChipGroupField.component-CNKD8Rmk.js";var g,_;function v(){return(v=e((()=>{r(),f(),g=t.div`
  display: flex;
  flex-direction: ${({$inline:e})=>e?`row`:`column`};
  align-items: ${({$inline:e})=>e?`center`:`flex-start`};
  gap: ${({$inline:e})=>e?`8px`:`4px`};
`,_=t(p)`
  display: block;
  width: 200px;
  max-width: 100%;
  height: 2.2rem;
`})))()}function y(e){let{label:t,message:n,error:r,labelPlacement:i=`above`,items:o,children:c,...u}=e,{isLoading:f,loadingLabel:p}=a(e);return f?(0,b.jsxs)(g,{$inline:i===`inline`,children:[t&&(0,b.jsx)(s,{$paddingBottom:`0px`,children:t}),(0,b.jsxs)(_,{title:p,viewBox:`0 0 200 22`,children:[(0,b.jsx)(`rect`,{x:`0`,y:`0`,width:`56`,height:`22`,rx:`4`}),(0,b.jsx)(`rect`,{x:`64`,y:`0`,width:`56`,height:`22`,rx:`4`}),(0,b.jsx)(`rect`,{x:`128`,y:`0`,width:`56`,height:`22`,rx:`4`})]}),n&&(0,b.jsx)(l,{children:n})]}):(0,b.jsxs)(h,{...u,children:[i===`above`&&t&&(0,b.jsx)(s,{$paddingBottom:`0px`,children:t}),(0,b.jsx)(h.List,{items:o,beforeChildren:i===`inline`&&t&&(0,b.jsx)(s,{$paddingBottom:`0px`,children:t}),children:c}),n&&(0,b.jsx)(l,{children:n}),r&&(0,b.jsx)(d,{children:r})]})}var b;function x(){return(x=e((()=>{u(),o(),c(),m(),i(),v(),b=n()})))()}export{x as n,y as t};