import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as n,R as r,dt as i,z as a}from"./iframe-Dr8HJHax.js";import{i as o,r as s}from"./utils-Xr9FwcOv.js";import{n as c,r as l}from"./useRenderProps-DKVCi9C1.js";import{n as u,t as d}from"./mixins-598yE0wi.js";import{n as f,r as p}from"./Loading.context-CX1GWtX4.js";import{n as m,t as h}from"./SkeletonLoader.component-alcxd5tv.js";import{n as g,t as _}from"./TextArea.context-8CnRo0Hy.js";var v,y;function b(){return(b=e((()=>{d(),a(),m(),v=r(h)`
  ${u.Border(`input`)}
  min-width: 200px;
  min-height: var(--textarea-height, 80px);
  width: 100%;
  display: block;
`,y=r.textarea`
  ${u.Regular}
  ${u.Border(`input`)}

  min-width: 200px;
  min-height: var(--textarea-height, 80px);
  width: 100%;
  padding: calc(var(--input-font-size) / 2) var(--input-padding-horiz);
  font-size: var(--input-font-size);
  color: var(--input-text-clr);
  background-color: var(--input-bg-clr);
  resize: none;

  &[data-resize="horizontal"] {
    resize: horizontal;
  }

  &[data-resize="vertical"] {
    resize: vertical;
  }

  &[data-resize="both"] {
    resize: both;
  }

  &:focus {
    box-shadow: 0 0 0 1px var(--input-border-clr);
    outline: var(--input-outline);
    --input-border-clr: var(--border-clr-focus);
  }
`})))()}var x,S,C;function w(){return(w=e((()=>{x=t(n(),1),b(),s(),c(),g(),f(),S=i(),C=(0,x.forwardRef)(function(e,t){[e,t]=o(_,e,t);let{isLoading:n,loadingLabel:r}=p(e),{className:i,size:a,style:s,isLoading:c,loadingLabel:u,...d}=e,f=l({componentClassName:i,size:a,style:s});return n?(0,S.jsx)(v,{className:f.className,style:f.style,title:r,children:(0,S.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`var(--input-border-radius)`,ry:`var(--input-border-radius)`})}):(0,S.jsx)(y,{ref:t,...f,...d})})})))()}export{w as n,C as t};