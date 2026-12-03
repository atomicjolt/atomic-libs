import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{dt as t,n,r}from"./iframe-C6lAKzM7.js";import{n as i}from"./useRenderFormat-D_4H-BzH.js";function a(e){return i(e=>e,e)}function o(){return(o=e((()=>{})))()}var s,c,l,u,d,f;function p(){return(p=e((()=>{n(),o(),s=t(),c=r.meta({title:`Formatting/FormatOptional`,component:a,parameters:{layout:`centered`},decorators:[e=>(0,s.jsx)(`div`,{style:{fontSize:`2rem`,fontFamily:`Arial, sans-serif`},children:(0,s.jsx)(e,{})})],argTypes:{fallback:{control:`text`}}}),l=c.story({args:{value:`Hello World`}}),u=c.story({args:{value:null,fallback:`No value`}}),d=c.story({args:{value:`Hello World`,children:e=>(0,s.jsx)(`strong`,{children:e})},parameters:{docs:{source:{code:`
<FormatOptional value="Hello World">
  {(value) => <strong>{value}</strong>}
</FormatOptional>
`}}}}),f=[`Primary`,`Fallback`,`CustomizeRender`],l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    value: "Hello World",
  },
})`,...l.input.parameters?.docs?.source}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    value: null,
    fallback: "No value",
  },
})`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    value: "Hello World",
    children: (v: any) => <strong>{v}</strong>,
  },
  parameters: {
    docs: {
      source: {
        code: \`
<FormatOptional value="Hello World">
  {(value) => <strong>{value}</strong>}
</FormatOptional>
\`,
      },
    },
  },
})`,...d.input.parameters?.docs?.source}}}})))()}p();export{d as CustomizeRender,u as Fallback,l as Primary,f as __namedExportsOrder};