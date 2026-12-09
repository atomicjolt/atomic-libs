import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as n,X as r,Y as i,zt as a}from"./iframe-FIEQ12dw.js";import{i as o,r as s}from"./utils-DxA2ILL7.js";import{n as c,r as l}from"./useRenderProps-DtBGdfKP.js";import{n as u,t as d}from"./mixins-DPItDT5C.js";import{n as f,r as p}from"./Loading.context-DW6gNa3Z.js";import{n as m,t as h}from"./SkeletonLoader.component-D_BThLWL.js";import{n as g,t as _}from"./TextArea.context-AA9HcGEn.js";var v,y;function b(){return(b=e((()=>{d(),r(),m(),v=i(h)`
  ${u.Border(`input`)}
  min-width: 200px;
  min-height: var(--textarea-height, 80px);
  width: 100%;
  display: block;
`,y=i.textarea`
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
`})))()}var x,S,C;function w(){return(w=e((()=>{x=t(a(),1),b(),s(),c(),g(),f(),S=n(),C=(0,x.forwardRef)(function(e,t){[e,t]=o(_,e,t);let{isLoading:n,loadingLabel:r}=p(e),{className:i,size:a,style:s,isLoading:c,loadingLabel:u,...d}=e,f=l({componentClassName:i,size:a,style:s});return n?(0,S.jsx)(v,{className:f.className,style:f.style,title:r,children:(0,S.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`var(--input-border-radius)`,ry:`var(--input-border-radius)`})}):(0,S.jsx)(y,{ref:t,...f,...d})})})))()}export{w as n,C as t};