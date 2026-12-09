import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,K as n,X as r,Y as i,zt as a}from"./iframe-okUocIUP.js";import{i as o,r as s}from"./useObjectRef-COp8M_T1.js";import{i as c,n as l,r as u,t as d}from"./utils-BigGVMgi.js";import{n as f,t as p}from"./filterDOMProps-PICRmxyX.js";import{n as m,r as h}from"./useRenderProps-0glOG9fM.js";import{n as g,t as _}from"./useNumberFormatter-CO8XJp4n.js";import{n as v,t as y}from"./useLabel-BTpRdB6o.js";import{i as b,n as x,r as S}from"./colors-DpoKO_sN.js";function C(e,t=-1/0,n=1/0){return Math.min(Math.max(e,t),n)}function w(e,t){let n=e,r=t.toString(),i=r.indexOf(`.`),a=i>=0?r.length-i:0;if(a>0){let e=10**a;n=Math.round(n*e)/e}return n}function T(e,t,n,r){t=Number(t),n=Number(n);let i=(e-(isNaN(t)?0:t))%r,a=w(Math.abs(i)*2>=r?e+Math.sign(i)*(r-Math.abs(i)):e-i,r);return isNaN(t)?!isNaN(n)&&a>n&&(a=Math.floor(w(n/r,r))*r):a<t?a=t:!isNaN(n)&&a>n&&(a=t+Math.floor(w((n-t)/r,r))*r),a=w(a,r),a}function E(){return(E=e((()=>{})))()}function D(e){let{value:t=0,minValue:n=0,maxValue:r=100,valueLabel:i,isIndeterminate:a,formatOptions:o={style:`percent`}}=e,c=p(e,{labelable:!0}),{labelProps:l,fieldProps:u}=y({...e,labelElementType:`span`});t=C(t,n,r);let d=(t-n)/(r-n),f=_(o);if(!a&&!i){let e=o.style===`percent`?d:t;i=f.format(e)}return{progressBarProps:s(c,{...u,"aria-valuenow":a?void 0:t,"aria-valuemin":n,"aria-valuemax":r,"aria-valuetext":a?void 0:i,role:`progressbar`}),labelProps:l}}function O(){return(O=e((()=>{f(),o(),v(),g()})))()}var k;function A(){return(A=e((()=>{l(),k=d()})))()}var j,M,N,P,F,I;function L(){return(L=e((()=>{S(),r(),j=n`
  100% {
    transform: rotate(360deg);
  }
`,M=n`
  0% {
    stroke-dasharray: 1, 200;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 89, 200;
    stroke-dashoffset: -35;
  }
  100% {
    stroke-dasharray: 89, 200;
    stroke-dashoffset: -98;
  }
`,N=i.circle`
  transition: stroke-dasharray 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  fill: transparent;
  ${b.defaults({$stroke:`var(--progress-circle-indicator-clr)`})}
`,P=i.circle`
  fill: transparent;
  ${b.defaults({$stroke:`var(--progress-circle-track-clr)`})}
`,F=i.circle`
  ${x.defaults({$fill:`var(--progress-circle-bg-clr)`})}
`,I=i.svg`
  &[data-indeterminate] {
    animation: ${j} 2s linear infinite;

    ${N} {
      transition: unset;
      animation: ${M} 1.5s ease-in-out infinite;
    }
  }
`})))()}var R,z,B;function V(){return(V=e((()=>{f(),R=a(),O(),u(),m(),A(),L(),z=t(),B=(0,R.forwardRef)(function(e,t){[e,t]=c(k,e,t);let{value:n=0,$size:r=`60`,$trackWidth:i=`10`,$indicatorColor:a=`var(--progress-circle-indicator-clr)`,$trackColor:o=`var(--progress-circle-track-clr)`,$bg:s=`var(--progress-circle-bg-clr)`,$linecap:l,className:u,style:d,isIndeterminate:f,minValue:m=0,maxValue:g=100,showValueLabel:_,"aria-hidden":v,...y}=e,{progressBarProps:b}=D({...e,label:void 0,...v&&{"aria-label":`progress`}}),[x,S]=(0,R.useMemo)(()=>{let e=(n-m)/(g-m)*100;return e>100?[100,0]:e<0?[0,100]:[e,100-e]},[n,m,g]),C=h({componentClassName:`aje-progresscircle`,className:u,style:d,selectors:{"data-indeterminate":f}});return(0,z.jsxs)(I,{width:r,height:r,viewBox:`0 0 44 44`,...v?{"aria-hidden":!0}:b,...C,...p(y),children:[(0,z.jsx)(F,{cx:`22`,cy:`22`,r:16,$fill:s}),(0,z.jsx)(P,{cx:`22`,cy:`22`,r:16,$stroke:o,strokeWidth:i}),(0,z.jsx)(N,{cx:`22`,cy:`22`,r:16,$stroke:a,strokeWidth:i,strokeDasharray:`${x} ${S}`,strokeDashoffset:`25`,strokeLinecap:l}),_&&(0,z.jsx)(`text`,{x:`22`,y:`22`,textAnchor:`middle`,dominantBaseline:`middle`,fill:a,fontSize:`10`,children:b[`aria-valuetext`]})]})}),B.displayName=`ProgressCircle`})))()}export{E as a,T as i,V as n,C as r,B as t};