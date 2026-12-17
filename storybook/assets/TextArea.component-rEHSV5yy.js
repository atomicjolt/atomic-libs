import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{J as n,Rt as r,St as i,Y as a}from"./iframe-DXHPnTil.js";import{i as o,r as s}from"./utils-Y9KeazpX.js";import{a as c,o as l}from"./useRenderProps-95c_LSnC.js";import{n as u,t as d}from"./mixins-BsQlm3PN.js";import{n as f,r as p}from"./Loading.context-Bd2jAU23.js";import{n as m,t as h}from"./SkeletonLoader.component-DrBobItW.js";import{n as g,t as _}from"./TextArea.context-Ddkd_JPn.js";var v,y;function b(){return(b=e((()=>{d(),a(),m(),v=n(h)`
  ${u.Border(`input`)}
  min-width: 200px;
  min-height: var(--textarea-height, 80px);
  width: 100%;
  display: block;
`,y=n.textarea`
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
`})))()}var x,S,C;function w(){return(w=e((()=>{x=t(r(),1),b(),s(),c(),g(),f(),S=i(),C=(0,x.forwardRef)(function(e,t){[e,t]=o(_,e,t);let{isLoading:n,loadingLabel:r}=p(e),{className:i,size:a,style:s,isLoading:c,loadingLabel:u,...d}=e,f=l({componentClassName:void 0,className:i,size:a,style:s});return n?(0,S.jsx)(v,{className:f.className,style:f.style,title:r,children:(0,S.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`var(--input-border-radius)`,ry:`var(--input-border-radius)`})}):(0,S.jsx)(y,{ref:t,...f,...d})})})))()}export{w as n,C as t};