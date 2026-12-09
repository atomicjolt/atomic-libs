import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,n,r}from"./iframe-FIEQ12dw.js";import{n as i,t as a}from"./Table.component-jbajE5g_.js";import{C as o,t as s}from"./helpers-B5OrYhd_.js";function c(e){let{columns:t,value:n,fallback:r,"aria-label":i,"aria-labelledby":o,"aria-describedby":s,"aria-details":c}=e;return n==null?(0,l.jsx)(l.Fragment,{children:r}):(0,l.jsxs)(a,{"aria-label":i,"aria-labelledby":o,"aria-describedby":s,"aria-details":c,children:[(0,l.jsx)(a.Header,{columns:t,children:e=>(0,l.jsx)(a.Column,{children:e.title},e.key)}),(0,l.jsx)(a.Body,{items:n,children:e=>(0,l.jsx)(a.Row,{columns:t,children:t=>(0,l.jsx)(a.Cell,{children:e[t.key]},t.key)})})]})}var l;function u(){return(u=e((()=>{i(),l=t()})))()}var d,f,p;function m(){return(m=e((()=>{n(),u(),o(),d=r.meta({title:`Formatting/FormatTable`,component:c,argTypes:{...s,fallback:{control:`text`}}}),f=d.story({args:{"aria-label":`People`,columns:[{key:`name`,title:`Name`},{key:`age`,title:`Age`}],value:[{key:`alice`,name:`Alice`,age:25},{key:`bob`,name:`Bob`,age:30}]}}),p=[`Primary`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    "aria-label": "People",
    columns: [
      { key: "name", title: "Name" },
      { key: "age", title: "Age" },
    ],
    value: [
      { key: "alice", name: "Alice", age: 25 },
      { key: "bob", name: "Bob", age: 30 },
    ],
  },
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{f as Primary,p as __namedExportsOrder};