import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{dt as t,n,r}from"./iframe-CW8RFhQs.js";import{n as i}from"./useRenderFormat-D_4H-BzH.js";function a(e,t={}){let{minUnit:n=`second`,maxUnit:r=`year`,style:i=`long`}=t,a=e,l=``,u=o.indexOf(r);for(;u>=0;){let e=o[u],t=c[e];if(t<=a){let n=Math.floor(a/t);a%=t;let r=s[i][e];n!==1&&i===`long`&&(r+=`s`),l+=n.toLocaleString(),i===`long`&&(l+=` `),l+=`${r} `}if(u--,e===n)break}if(l=l.trim(),l===``){l=`0`;let e=s[i][n];i===`long`&&(e+=`s`),l+=` ${e}`}return l}var o,s,c;function l(){return(l=e((()=>{o=[`second`,`minute`,`hour`,`day`,`week`,`month`,`year`],s={long:{year:`year`,month:`month`,week:`week`,day:`day`,hour:`hour`,minute:`minute`,second:`second`},short:{year:`yr`,month:`mo`,week:`wk`,day:`day`,hour:`hr`,minute:`min`,second:`sec`},narrow:{year:`y`,month:`mo`,week:`w`,day:`d`,hour:`h`,minute:`m`,second:`s`}},c={year:31536e3,month:2592e3,week:604800,day:86400,hour:3600,minute:60,second:1}})))()}function u(e){return i(a,e)}function d(){return(d=e((()=>{l()})))()}var f,p,m,h,g,_;function v(){return(v=e((()=>{n(),d(),f=t(),p=r.meta({title:`Formatting/FormatDuration`,component:u,parameters:{layout:`centered`},decorators:[e=>(0,f.jsx)(`div`,{style:{fontSize:`2rem`,fontFamily:`Arial, sans-serif`},children:(0,f.jsx)(e,{})})],argTypes:{value:{control:`number`},minUnit:{control:`select`,options:[`second`,`minute`,`hour`,`day`,`week`,`month`,`year`]},maxUnit:{control:`select`,options:[`second`,`minute`,`hour`,`day`,`week`,`month`,`year`]},fallback:{control:`text`},style:{control:`select`,options:[`long`,`short`,`narrow`],table:{defaultValue:{summary:`"long"`}}}}}),m=p.story({args:{value:3892}}),h=p.story({args:{value:null,fallback:`No duration`}}),g=p.story({args:{...m.input.args,children:e=>(0,f.jsxs)(`strong`,{children:[`Duration: `,e]})},parameters:{docs:{source:{code:`
<FormatDuration value={3892}>
  {(value) => <strong>Duration: {value}</strong>}
</FormatDuration>
`}}}}),_=[`Primary`,`NoDuration`,`CustomizeRender`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    value: 3892,
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    value: null,
    fallback: "No duration",
  },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: (value) => <strong>Duration: {value}</strong>,
  },
  parameters: {
    docs: {
      source: {
        code: \`
<FormatDuration value={3892}>
  {(value) => <strong>Duration: {value}</strong>}
</FormatDuration>
\`,
      },
    },
  },
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{g as CustomizeRender,h as NoDuration,m as Primary,_ as __namedExportsOrder};