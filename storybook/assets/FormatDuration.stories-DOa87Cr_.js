import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-sb4HCJml.js";import{n}from"./useRenderFormat-D_4H-BzH.js";function r(e,t={}){let{minUnit:n=`second`,maxUnit:r=`year`,style:s=`long`}=t,c=e,l=``,u=i.indexOf(r);for(;u>=0;){let e=i[u],t=o[e];if(t<=c){let n=Math.floor(c/t);c%=t;let r=a[s][e];n!==1&&s===`long`&&(r+=`s`),l+=n.toLocaleString(),s===`long`&&(l+=` `),l+=`${r} `}if(u--,e===n)break}if(l=l.trim(),l===``){l=`0`;let e=a[s][n];s===`long`&&(e+=`s`),l+=` ${e}`}return l}var i,a,o;function s(){return(s=e((()=>{i=[`second`,`minute`,`hour`,`day`,`week`,`month`,`year`],a={long:{year:`year`,month:`month`,week:`week`,day:`day`,hour:`hour`,minute:`minute`,second:`second`},short:{year:`yr`,month:`mo`,week:`wk`,day:`day`,hour:`hr`,minute:`min`,second:`sec`},narrow:{year:`y`,month:`mo`,week:`w`,day:`d`,hour:`h`,minute:`m`,second:`s`}},o={year:31536e3,month:2592e3,week:604800,day:86400,hour:3600,minute:60,second:1}})))()}function c(e){return n(r,e)}function l(){return(l=e((()=>{s();try{c.displayName=`FormatDuration`,c.__docgenInfo={description:`Formats a given duration in seconds into a human-readable string.`,displayName:`FormatDuration`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Format/FormatDuration/FormatDuration.component.tsx`,methods:[],props:{value:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/FormatDuration/FormatDuration.component.tsx`,name:`FormatDurationProps`}],description:"The duration to format, in seconds. When `null` or `undefined`, `fallback` is rendered instead.",name:`value`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/FormatDuration/FormatDuration.component.tsx`,name:`FormatDurationProps`},required:!1,tags:{},type:{name:`number | null`}},children:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/Format.types.ts`,name:`FormatterProps`}],description:`Render function that receives the formatted value. By default the formatted value is rendered as text.`,name:`children`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/Format.types.ts`,name:`FormatterProps`},required:!1,tags:{},type:{name:`FormatterChildren<string>`}},fallback:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/Format.types.ts`,name:`FormatterProps`}],description:"Rendered when `value` is `null` or `undefined`.",name:`fallback`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/Format.types.ts`,name:`FormatterProps`},required:!1,tags:{},type:{name:`ReactNode`}},minUnit:{defaultValue:{value:`"second"`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/hooks/useDurationFormatter.ts`,name:`FormatDurationOptions`}],description:`The smallest unit to display
If the duration is smaller than this unit, it will output "0 \\<unit\\>"`,name:`minUnit`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/hooks/useDurationFormatter.ts`,name:`FormatDurationOptions`},required:!1,tags:{default:`"second"`},type:{name:`enum`,raw:`DurationUnit`,value:[{value:`"day"`},{value:`"hour"`},{value:`"minute"`},{value:`"second"`},{value:`"month"`},{value:`"week"`},{value:`"year"`}]}},maxUnit:{defaultValue:{value:`"year"`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/hooks/useDurationFormatter.ts`,name:`FormatDurationOptions`}],description:`The largest unit to display`,name:`maxUnit`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/hooks/useDurationFormatter.ts`,name:`FormatDurationOptions`},required:!1,tags:{default:`"year"`},type:{name:`enum`,raw:`DurationUnit`,value:[{value:`"day"`},{value:`"hour"`},{value:`"minute"`},{value:`"second"`},{value:`"month"`},{value:`"week"`},{value:`"year"`}]}},style:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/hooks/useDurationFormatter.ts`,name:`FormatDurationOptions`}],description:`The style of the duration
- long: "1 year 2 months 3 weeks 4 days 5 hours 6 minutes 7 seconds"
- short: "1 yr 2 mo 3 wk 4 days 5 hr 6 min 7 sec"
- narrow: "1y 2mo 3w 4d 5h 6m 7s"`,name:`style`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/hooks/useDurationFormatter.ts`,name:`FormatDurationOptions`},required:!1,tags:{},type:{name:`enum`,raw:`DurationStyle`,value:[{value:`"long"`},{value:`"short"`},{value:`"narrow"`}]}}},tags:{}}}catch{}})))()}var u,d,f,p,m,h;function g(){return(g=e((()=>{l(),u=t(),d={title:`Formatting/FormatDuration`,component:c,parameters:{layout:`centered`},decorators:[e=>(0,u.jsx)(`div`,{style:{fontSize:`2rem`,fontFamily:`Arial, sans-serif`},children:(0,u.jsx)(e,{})})],argTypes:{value:{control:`number`},minUnit:{control:`select`,options:[`second`,`minute`,`hour`,`day`,`week`,`month`,`year`]},maxUnit:{control:`select`,options:[`second`,`minute`,`hour`,`day`,`week`,`month`,`year`]},fallback:{control:`text`},style:{control:`select`,options:[`long`,`short`,`narrow`],table:{defaultValue:{summary:`"long"`}}}}},f={args:{value:3892}},p={args:{value:null,fallback:`No duration`}},m={args:{...f.args,children:e=>(0,u.jsxs)(`strong`,{children:[`Duration: `,e]})},parameters:{docs:{source:{code:`
<FormatDuration value={3892}>
  {(value) => <strong>Duration: {value}</strong>}
</FormatDuration>
`}}}},h=[`Primary`,`NoDuration`,`CustomizeRender`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    value: 3892
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    value: null,
    fallback: "No duration"
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: value => <strong>Duration: {value}</strong>
  },
  parameters: {
    docs: {
      source: {
        code: \`
<FormatDuration value={3892}>
  {(value) => <strong>Duration: {value}</strong>}
</FormatDuration>
\`
      }
    }
  }
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as CustomizeRender,p as NoDuration,f as Primary,h as __namedExportsOrder,d as default};