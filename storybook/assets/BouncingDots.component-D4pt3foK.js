import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,K as n,X as r,Y as i}from"./iframe-FIEQ12dw.js";import{n as a,t as o}from"./filterDOMProps-PICRmxyX.js";import{n as s,r as c}from"./useRenderProps-DtBGdfKP.js";import{n as l,t as u}from"./mixins-DPItDT5C.js";var d,f,p;function m(){return(m=e((()=>{u(),r(),d=i.div`
  ${l.Sizing}
  --size-sm-x: 10px;
  --size-md-x: 20px;
  --size-lg-x: 30px;

  ${({$duration:e})=>e?`--animation-duration: ${e}ms;`:``}

  font-size: var(--size-x);
  display: flex;
  align-items: center;
  gap: 0.25em;
`,f=n`
  from {
    transform: translateY(-25%);
  }
  to {
    transform: translateY(25%);
  }
`,p=i.span`
  width: 0.5em;
  height: 0.5em;
  border-radius: 50%;
  background-color: var(--animation-clr);
  transform: translateY(-25%);
  animation-name: ${f};
  animation-duration: var(--animation-duration);
  animation-timing-function: cubic-bezier(0.5, 0.05, 1, 0.5);
  animation-direction: alternate;
  animation-iteration-count: infinite;
  animation-delay: calc(
    var(--animation-duration) * ${({$count:e})=>e*.5}
  );
`})))()}function h(e){let{size:t=`medium`,duration:n=500,count:r=3}=e,i=c({...e,componentClassName:`aje-bouncing-dots`,size:t});return(0,g.jsx)(d,{...i,...o(e,{labelable:!0}),role:e[`aria-label`]||e[`aria-labelledby`]?`img`:void 0,$duration:n,children:[...Array(r)].map((e,t)=>(0,g.jsx)(p,{$count:t,className:`aje-bouncing-dots__dot`},t))})}var g;function _(){return(_=e((()=>{a(),s(),m(),g=t()})))()}export{_ as n,h as t};