import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{F as t,R as n,dt as r,z as i}from"./iframe-C6lAKzM7.js";import{n as a,r as o}from"./useRenderProps-Du_HMM6L.js";import{n as s,t as c}from"./mixins-DSscM5IM.js";var l,u;function d(){return(d=e((()=>{c(),i(),l=t`
  0% {
    opacity: 0;
    transform: rotate(90deg) scale(0);
  }
  100% {
    opacity: 1;
    transform: rotate(45deg) scale(1);
  }
`,u=n.span`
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
`})))()}function f(e){let{size:t=`medium`}=e,n=o({...e,componentClassName:`aje-checkmark`,size:t});return(0,p.jsx)(u,{...n,"data-testid":`checkmark`})}var p;function m(){return(m=e((()=>{a(),d(),p=r()})))()}export{m as n,f as t};