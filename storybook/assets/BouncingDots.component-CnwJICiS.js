import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{F as t,R as n,dt as r,z as i}from"./iframe-CW8RFhQs.js";import{n as a,t as o}from"./filterDOMProps-PICRmxyX.js";import{n as s,r as c}from"./useRenderProps-DbAuIDt5.js";import{n as l,t as u}from"./mixins-CFb3D7g2.js";var d,f,p;function m(){return(m=e((()=>{u(),i(),d=n.div`
  ${l.Sizing}
  --size-sm-x: 10px;
  --size-md-x: 20px;
  --size-lg-x: 30px;

  ${({$duration:e})=>e?`--animation-duration: ${e}ms;`:``}

  font-size: var(--size-x);
  display: flex;
  align-items: center;
  gap: 0.25em;
`,f=t`
  from {
    transform: translateY(-25%);
  }
  to {
    transform: translateY(25%);
  }
`,p=n.span`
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
`})))()}function h(e){let{size:t=`medium`,duration:n=500,count:r=3}=e,i=c({...e,componentClassName:`aje-bouncing-dots`,size:t});return(0,g.jsx)(d,{...i,...o(e,{labelable:!0}),role:e[`aria-label`]||e[`aria-labelledby`]?`img`:void 0,$duration:n,children:[...Array(r)].map((e,t)=>(0,g.jsx)(p,{$count:t,className:`aje-bouncing-dots__dot`},t))})}var g;function _(){return(_=e((()=>{a(),s(),m(),g=r()})))()}export{_ as n,h as t};