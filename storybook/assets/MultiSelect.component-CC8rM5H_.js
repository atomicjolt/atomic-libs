import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as t,R as n,dt as r,z as i}from"./iframe-Dr8HJHax.js";import{n as a,r as o}from"./useRenderProps-DKVCi9C1.js";import{n as s,t as c}from"./MaterialIcon.component-Dc-ZhDQ9.js";import{n as l,r as u}from"./Loading.context-CX1GWtX4.js";import{n as d,t as f}from"./Button.component-e_FcEBtC.js";import{n as p,t as m}from"./Popover.component-Mgg4cp3m.js";import{n as h,t as g}from"./ListBox.component-CRUUnwwa.js";import{n as _,t as v}from"./SkeletonLoader.component-alcxd5tv.js";import{n as y,t as b}from"./FloatingFieldInputWrapper-DD1TAXkL.js";import{n as x,t as S}from"./Dropdowns.styles-ZqpkV-I9.js";import{a as C,i as w,n as T,o as E,r as D,t as O}from"./MultiSelectField.component-NZ8p0HQ3.js";var k,A,j,M;function N(){return(N=e((()=>{i(),T(),E(),x(),_(),k=n(v)`
  width: var(--size-x);
  max-width: 100%;
  height: var(--input-height, 40px);
  display: block;
`,A=n(O)`
  &.aje-multiselect--floating {
    ${S}
  }
`,j=n(C)`
  &.aje-multiselect--floating {
    ${S}
  }
`,M=n.span`
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`})))()}function P(e){let t=(0,I.useRef)(null),{label:n,error:r,message:i,placeholder:a=`Select an option`,selectionPlaceholder:s=`Items selected`,variant:l=`default`,maxHeight:d=300,dropdownPlacement:p=`bottom start`,size:h=`medium`}=e,{isLoading:_,loadingLabel:v}=u(e),y=o({componentClassName:`aje-multiselect`,variant:l,size:h,...e}),x=R[l]??`dropdown`;return _?(0,L.jsx)(j,{...y,children:(0,L.jsx)(b,{label:n,message:i,error:r,floating:l===`floating`,children:(0,L.jsx)(k,{title:v,children:(0,L.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`var(--input-border-radius)`,ry:`var(--input-border-radius)`})})})}):(0,L.jsxs)(A,{...e,...y,ref:t,children:[(0,L.jsx)(b,{label:n,message:i,error:r,floating:l===`floating`,children:(0,L.jsxs)(f,{variant:x,children:[(0,L.jsx)(F,{selectionPlaceholder:s,placeholder:a,variant:l}),(0,L.jsx)(c,{icon:`arrow_drop_down`,style:{marginLeft:`auto`}})]})}),(0,L.jsx)(m,{maxHeight:d,placement:p,children:(0,L.jsx)(g,{items:e.items,children:e.children})})]})}function F(e){let{selectionPlaceholder:t,placeholder:n,variant:r}=e,i=(0,I.useContext)(D);if(i)return r===`floating`?i.selectionManager.selectedKeys.size>0?(0,L.jsx)(M,{children:t}):``:i.selectionManager.selectedKeys.size>0?(0,L.jsx)(M,{children:t}):(0,L.jsx)(M,{children:n})}var I,L,R;function z(){return(z=e((()=>{I=t(),p(),h(),y(),d(),s(),a(),w(),N(),l(),L=r(),R={default:`dropdown`,floating:`dropdown`}})))()}export{z as n,P as t};