import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as t,R as n,dt as r,z as i}from"./iframe-Dr8HJHax.js";import{n as a,r as o}from"./useRenderProps-DKVCi9C1.js";import{n as s,t as c}from"./MaterialIcon.component-Dc-ZhDQ9.js";import{n as l,r as u}from"./Loading.context-CX1GWtX4.js";import{n as d,t as f}from"./useTranslations-gXyR9v0C.js";import{n as p,t as m}from"./Button.component-e_FcEBtC.js";import{n as h,t as g}from"./Popover.component-Mgg4cp3m.js";import{i as _,n as v,r as y,t as b}from"./SelectField.component-DrZjwrnC.js";import{n as x,t as S}from"./ListBox.component-CRUUnwwa.js";import{n as C,t as w}from"./SkeletonLoader.component-alcxd5tv.js";import{n as T,t as E}from"./FloatingFieldInputWrapper-DD1TAXkL.js";import{n as D,t as O}from"./Dropdowns.styles-ZqpkV-I9.js";var k,A,j;function M(){return(M=e((()=>{i(),D(),v(),_(),C(),k=n(w)`
  width: var(--size-x);
  max-width: 100%;
  height: var(--input-height, 40px);
  display: block;
`,A=n(b)`
  &.aje-select--floating {
    ${O}
  }
`,j=n(y)`
  &.aje-select--floating {
    ${O}
  }
`,n.span`
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`})))()}var N,P,F,I;function L(){return(L=e((()=>{N=t(),a(),f(),h(),x(),v(),T(),M(),p(),s(),l(),P=r(),F={default:`dropdown`,ghost:`dropdown-ghost`},I=(0,N.forwardRef)(function(e,t){let{label:n,error:r,message:i,variant:a=`default`,maxHeight:s=300,dropdownPlacement:l=`bottom start`,size:f=`medium`}=e,p=d(),h=e.placeholder??p(`select.placeholder`),{isLoading:_,loadingLabel:v}=u(e),y=o({componentClassName:`aje-select`,variant:a,size:f,...e}),x=F[a]??`dropdown`;return _?(0,P.jsx)(j,{...y,children:(0,P.jsx)(E,{floating:a===`floating`,label:n,message:i,error:r,children:(0,P.jsx)(k,{title:v,children:(0,P.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`var(--input-border-radius)`,ry:`var(--input-border-radius)`})})})}):(0,P.jsxs)(A,{...e,...y,ref:t,children:[(0,P.jsx)(E,{floating:a===`floating`,label:n,message:i,error:r,children:(0,P.jsxs)(m,{variant:x,children:[(0,P.jsx)(b.Value,{placeholder:a===`floating`?null:h}),(0,P.jsx)(c,{icon:`arrow_drop_down`,style:{marginLeft:`auto`}})]})}),(0,P.jsx)(g,{maxHeight:s,placement:l,children:(0,P.jsx)(S,{items:e.items,children:e.children})})]})})})))()}export{L as n,I as t};