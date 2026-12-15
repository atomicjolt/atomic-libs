import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,X as n,Y as r,zt as i}from"./iframe-DFuxj9dz.js";import{n as a,r as o}from"./useRenderProps-6FDoSSs2.js";import{n as s,t as c}from"./MaterialIcon.component-CnQX8_BX.js";import{n as l,r as u}from"./Loading.context-cibgdySv.js";import{n as d,t as f}from"./useTranslations-CpFqQ-XN.js";import{n as p,t as m}from"./Button.component-DiRBuCCZ.js";import{n as h,t as g}from"./Popover.component-B5e-ClTt.js";import{i as _,n as v,r as y,t as b}from"./SelectField.component-BU-q2XRy.js";import{n as x,t as S}from"./ListBox.component-DEzZL3fx.js";import{n as C,t as w}from"./SkeletonLoader.component-BbA2hJDs.js";import{n as T,t as E}from"./FloatingFieldInputWrapper-BrDnd-tq.js";import{n as D,t as O}from"./Dropdowns.styles-DJHslTWG.js";var k,A,j;function M(){return(M=e((()=>{n(),D(),v(),_(),C(),k=r(w)`
  width: var(--size-x);
  max-width: 100%;
  height: var(--input-height, 40px);
  display: block;
`,A=r(b)`
  &.aje-select--floating {
    ${O}
  }
`,j=r(y)`
  &.aje-select--floating {
    ${O}
  }
`,r.span`
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`})))()}var N,P,F,I;function L(){return(L=e((()=>{N=i(),a(),f(),h(),x(),v(),T(),M(),p(),s(),l(),P=t(),F={default:`dropdown`,ghost:`dropdown-ghost`},I=(0,N.forwardRef)(function(e,t){let{label:n,error:r,message:i,variant:a=`default`,maxHeight:s=300,dropdownPlacement:l=`bottom start`,size:f=`medium`}=e,p=d(),h=e.placeholder??p(`select.placeholder`),{isLoading:_,loadingLabel:v}=u(e),y=o({componentClassName:`aje-select`,variant:a,size:f,...e}),x=F[a]??`dropdown`;return _?(0,P.jsx)(j,{...y,children:(0,P.jsx)(E,{floating:a===`floating`,label:n,message:i,error:r,children:(0,P.jsx)(k,{title:v,children:(0,P.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`var(--input-border-radius)`,ry:`var(--input-border-radius)`})})})}):(0,P.jsxs)(A,{...e,...y,ref:t,children:[(0,P.jsx)(E,{floating:a===`floating`,label:n,message:i,error:r,children:(0,P.jsxs)(m,{variant:x,children:[(0,P.jsx)(b.Value,{placeholder:a===`floating`?null:h}),(0,P.jsx)(c,{icon:`arrow_drop_down`,style:{marginLeft:`auto`}})]})}),(0,P.jsx)(g,{maxHeight:s,placement:l,children:(0,P.jsx)(S,{items:e.items,children:e.children})})]})})})))()}export{L as n,I as t};