import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-sb4HCJml.js";import{n}from"./useRenderFormat-D_4H-BzH.js";function r(e){return n(e=>e,e)}function i(){return(i=e((()=>{try{r.displayName=`FormatOptional`,r.__docgenInfo={description:"Optionally render a potentially null value.\nIf the value is null / undefined, the `fallback` is rendered,\notherwise the given `value` is rendered",displayName:`FormatOptional`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Format/FormatOptional/FormatOptional.component.tsx`,methods:[],props:{value:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/Format.types.ts`,name:`FormatterProps`}],description:"The value to format. When `null` or `undefined`, `fallback` is rendered instead.",name:`value`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/Format.types.ts`,name:`FormatterProps`},required:!1,tags:{},type:{name:`T | null`}},children:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/Format.types.ts`,name:`FormatterProps`}],description:`Render function that receives the formatted value. By default the formatted value is rendered as text.`,name:`children`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/Format.types.ts`,name:`FormatterProps`},required:!1,tags:{},type:{name:`FormatterChildren<T>`}},fallback:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/Format.types.ts`,name:`FormatterProps`}],description:"Rendered when `value` is `null` or `undefined`.",name:`fallback`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/Format.types.ts`,name:`FormatterProps`},required:!1,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}})))()}var a,o,s,c,l,u;function d(){return(d=e((()=>{i(),a=t(),o={title:`Formatting/FormatOptional`,component:r,parameters:{layout:`centered`},decorators:[e=>(0,a.jsx)(`div`,{style:{fontSize:`2rem`,fontFamily:`Arial, sans-serif`},children:(0,a.jsx)(e,{})})],argTypes:{fallback:{control:`text`}}},s={args:{value:`Hello World`}},c={args:{value:null,fallback:`No value`}},l={args:{value:`Hello World`,children:e=>(0,a.jsx)(`strong`,{children:e})},parameters:{docs:{source:{code:`
<FormatOptional value="Hello World">
  {(value) => <strong>{value}</strong>}
</FormatOptional>
`}}}},u=[`Primary`,`Fallback`,`CustomizeRender`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    value: "Hello World"
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    value: null,
    fallback: "No value"
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    value: "Hello World",
    children: (v: any) => <strong>{v}</strong>
  },
  parameters: {
    docs: {
      source: {
        code: \`
<FormatOptional value="Hello World">
  {(value) => <strong>{value}</strong>}
</FormatOptional>
\`
      }
    }
  }
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as CustomizeRender,c as Fallback,s as Primary,u as __namedExportsOrder,o as default};