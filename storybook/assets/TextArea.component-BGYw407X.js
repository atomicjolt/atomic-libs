import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{M as n,N as r,kt as i,lt as a}from"./iframe-sb4HCJml.js";import{i as o,r as s}from"./utils-BtBvqRAq.js";import{n as c,r as l}from"./useRenderProps-Bf7eB0ye.js";import{n as u,t as d}from"./mixins-BtuNUNEi.js";import{n as f,r as p}from"./Loading.context-DKO25Ttv.js";import{n as m,t as h}from"./SkeletonLoader.component-COjWbt3h.js";import{n as g,t as _}from"./TextArea.context-CqHjeph6.js";var v,y;function b(){return(b=e((()=>{d(),r(),m(),v=n(h)`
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
`})))()}var x,S,C;function w(){return(w=e((()=>{x=t(i(),1),b(),s(),c(),g(),f(),S=a(),C=(0,x.forwardRef)(function(e,t){[e,t]=o(_,e,t);let{isLoading:n,loadingLabel:r}=p(e),{className:i,size:a,style:s,isLoading:c,loadingLabel:u,...d}=e,f=l({componentClassName:i,size:a,style:s});return n?(0,S.jsx)(v,{className:f.className,style:f.style,title:r,children:(0,S.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`var(--input-border-radius)`,ry:`var(--input-border-radius)`})}):(0,S.jsx)(y,{ref:t,...f,...d})});try{C.displayName=`TextArea`,C.__docgenInfo={description:"A wrapped `<textarea />` element",displayName:`TextArea`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Fields/Atoms/TextArea/TextArea.component.tsx`,methods:[],props:{id:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`DomProps`}],description:`Unique id for the component`,name:`id`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`DomProps`},required:!1,tags:{},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`}],description:`Add classes to the root element of the component.
Refer to this for possible values: https://github.com/JedWatson/classnames#readme`,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`},required:!1,tags:{},type:{name:`Argument | Argument[]`}},size:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`}],description:`Size of the component`,name:`size`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`},required:!1,tags:{},type:{name:`enum`,raw:`ExtendedSize`,value:[{value:`"auto"`},{value:`"medium"`},{value:`"small"`},{value:`"large"`},{value:`"full"`}]}},isLoading:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`TypeLiteral`}],description:`When loading is true, the content will be replaced with a spinner.
When it is false, the content will be shown normally`,name:`isLoading`,required:!1,tags:{},type:{name:`boolean`}},loadingLabel:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`TypeLiteral`}],description:`aria accessibility label to inform screen-readers that it is loading`,name:`loadingLabel`,required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}export{w as n,C as t};