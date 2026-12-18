import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{St as t,n,r}from"./iframe-CAYbBX0I.js";import{n as i,t as a}from"./Table.component-B1YEZw_V.js";function o(e){let{columns:t,value:n,fallback:r,"aria-label":i,"aria-labelledby":o,"aria-describedby":c,"aria-details":l}=e;return n==null?(0,s.jsx)(s.Fragment,{children:r}):(0,s.jsxs)(a,{"aria-label":i,"aria-labelledby":o,"aria-describedby":c,"aria-details":l,children:[(0,s.jsx)(a.Header,{columns:t,children:e=>(0,s.jsx)(a.Column,{children:e.title},e.key)}),(0,s.jsx)(a.Body,{items:n,children:e=>(0,s.jsx)(a.Row,{columns:t,children:t=>(0,s.jsx)(a.Cell,{children:e[t.key]},t.key)})})]})}var s;function c(){return(c=e((()=>{i(),s=t()})))()}var l,u,d;function f(){return(f=e((()=>{n(),c(),l=r.meta({title:`Formatting/FormatTable`,component:o,argTypes:{fallback:{control:`text`}}}),u=l.story({args:{"aria-label":`People`,columns:[{key:`name`,title:`Name`},{key:`age`,title:`Age`}],value:[{key:`alice`,name:`Alice`,age:25},{key:`bob`,name:`Bob`,age:30}]}}),d=[`Primary`],u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...u.input.parameters?.docs?.source}}}})))()}f();export{u as Primary,d as __namedExportsOrder};