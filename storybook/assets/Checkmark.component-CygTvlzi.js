import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{M as t,N as n,k as r,lt as i}from"./iframe-D2iqttqn.js";import{n as a,r as o}from"./useRenderProps-BaFSb8FU.js";import{n as s,t as c}from"./mixins-Cs7bDZ2i.js";var l,u;function d(){return(d=e((()=>{c(),n(),l=r`
  0% {
    opacity: 0;
    transform: rotate(90deg) scale(0);
  }
  100% {
    opacity: 1;
    transform: rotate(45deg) scale(1);
  }
`,u=t.span`
  ${s.Sizing}
  --size-sm-x: 10px;
  --size-md-x: 20px;
  --size-lg-x: 30px;

  font-size: var(--size-x);

  display: inline-block;
  position: relative;
  top: -0.125em;
  width: 0.5em;
  height: 1em;
  border-bottom: 0.2em solid var(--animation-clr);
  border-right: 0.2em solid var(--animation-clr);
  transform: rotate(45deg) scale(0);
  animation: ${l} 300ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
`})))()}function f(e){let{size:t=`medium`}=e,n=o({...e,componentClassName:`aje-checkmark`,size:t});return(0,p.jsx)(u,{...n,"data-testid":`checkmark`})}var p;function m(){return(m=e((()=>{a(),d(),p=i();try{f.displayName=`Checkmark`,f.__docgenInfo={description:`A checkmark that pops in with a short animation when it first renders.`,displayName:`Checkmark`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Animations/Checkmark/Checkmark.component.tsx`,methods:[],props:{size:{defaultValue:{value:`"medium"`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Animations/Checkmark/Checkmark.component.tsx`,name:`CheckmarkProps`}],description:`Size of the checkmark`,name:`size`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Animations/Checkmark/Checkmark.component.tsx`,name:`CheckmarkProps`},required:!1,tags:{default:`"medium"`},type:{name:`enum`,raw:`Size`,value:[{value:`"small"`},{value:`"medium"`},{value:`"large"`}]}},className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderClassName<never>`}},style:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`style`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderStyle<never>`}}},tags:{}}}catch{}})))()}export{m as n,f as t};