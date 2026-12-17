import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Rt as t,St as n,n as r,r as i}from"./iframe-DXHPnTil.js";import{n as a,t as o}from"./context-DI4n8Lrx.js";import{n as s}from"./useRenderFormat-D_4H-BzH.js";function c(e={}){let{locale:t}=o();return(0,l.useMemo)(()=>new Intl.ListFormat(t,e),[t,e])}var l;function u(){return(u=e((()=>{a(),l=t()})))()}function d(e){let t=c(e);return s(t.format.bind(t),e)}function f(){return(f=e((()=>{u()})))()}var p,m,h,g,_;function v(){return(v=e((()=>{r(),f(),p=n(),m=i.meta({title:`Formatting/FormatList`,component:d,parameters:{layout:`centered`},decorators:[e=>(0,p.jsx)(`div`,{style:{fontSize:`2rem`,fontFamily:`Arial, sans-serif`},children:(0,p.jsx)(e,{})})],argTypes:{value:{control:`object`},type:{control:`select`,options:[`conjunction`,`disjunction`,`unit`]},localeMatcher:{control:`select`,options:[`lookup`,`best fit`]},style:{control:`select`,options:[`long`,`short`,`narrow`]},fallback:{control:`text`}}}),h=m.story({args:{value:[`Motorcycle`,`Bus`,`Car`],type:`conjunction`}}),g=m.story({args:{value:null,fallback:`No items`}}),_=[`Primary`,`Fallback`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    value: ["Motorcycle", "Bus", "Car"],
    type: "conjunction",
  },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    value: null,
    fallback: "No items",
  },
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{g as Fallback,h as Primary,_ as __namedExportsOrder};