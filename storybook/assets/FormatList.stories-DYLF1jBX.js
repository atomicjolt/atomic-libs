import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as t,dt as n,n as r,r as i}from"./iframe-Dr8HJHax.js";import{n as a}from"./useRenderFormat-D_4H-BzH.js";import{n as o,t as s}from"./context-C0AJXCWa.js";function c(e={}){let{locale:t}=s();return(0,l.useMemo)(()=>new Intl.ListFormat(t,e),[t,e])}var l;function u(){return(u=e((()=>{o(),l=t()})))()}function d(e){let t=c(e);return a(t.format.bind(t),e)}function f(){return(f=e((()=>{u()})))()}var p,m,h,g,_;function v(){return(v=e((()=>{r(),f(),p=n(),m=i.meta({title:`Formatting/FormatList`,component:d,parameters:{layout:`centered`},decorators:[e=>(0,p.jsx)(`div`,{style:{fontSize:`2rem`,fontFamily:`Arial, sans-serif`},children:(0,p.jsx)(e,{})})],argTypes:{value:{control:`object`},type:{control:`select`,options:[`conjunction`,`disjunction`,`unit`]},localeMatcher:{control:`select`,options:[`lookup`,`best fit`]},style:{control:`select`,options:[`long`,`short`,`narrow`]},fallback:{control:`text`}}}),h=m.story({args:{value:[`Motorcycle`,`Bus`,`Car`],type:`conjunction`}}),g=m.story({args:{value:null,fallback:`No items`}}),_=[`Primary`,`Fallback`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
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