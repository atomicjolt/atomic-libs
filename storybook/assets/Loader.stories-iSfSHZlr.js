import{j as e}from"./iframe-ec9B4GQv.js";import{R as a,A as x}from"./helpers-Bkjsamof.js";import{L as y}from"./Loader.component-DEgh0XB8.js";import{S as f}from"./Spinner.component-Bl7NhJPV.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-DBNPPRSX.js";import"./useFocusable-kqOf9hCg.js";import"./useObjectRef-BWKPmz46.js";import"./SSRProvider-DOF0XmQ2.js";import"./filterDOMProps-CeZl_uWj.js";import"./useRenderProps-Bc8VOaF3.js";import"./index-CBjKvOJ2.js";import"./mixins-hFhjTf_P.js";import"./Flex.component-oSndixDD.js";import"./index-BF9GtI8q.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-D-ZhrqG3.js";import"./ProgressCircle.component-BnzjFWTs.js";import"./useLabel-CwEQBRol.js";import"./useLabels-BYAFS1HK.js";import"./useNumberFormatter-Co6uPhD7.js";import"./context-DbTLF7vv.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";const J={title:"Feedback/Loader",component:y,argTypes:{...x,...a,isLoading:{control:"boolean",table:{category:"State"}},children:{...a.children,description:"The loading animation, shown while `isLoading` is true. When loading finishes a `Checkmark` replaces it, unless `children` is a function: it's called with `{ isLoading }` and its result is rendered in both states."}}},r={args:{message:"Loading...",children:e.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 200 200",height:"200px",width:"200px",children:e.jsxs("rect",{fill:"#3298FF",stroke:"#3298FF",strokeWidth:"30",strokeLinejoin:"round",width:"30",height:"30",x:"85",y:"85",rx:"0",ry:"0",children:[e.jsx("animate",{attributeName:"rx",calcMode:"spline",dur:"2",values:"15;15;5;15;15",keySplines:".5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"ry",calcMode:"spline",dur:"2",values:"15;15;10;15;15",keySplines:".5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"height",calcMode:"spline",dur:"2",values:"30;30;1;30;30",keySplines:".5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"y",calcMode:"spline",dur:"2",values:"40;170;40;",keySplines:".6 0 1 .4;0 .8 .2 1",repeatCount:"indefinite"})]})})}},t={args:{...r.args,orientation:"horizontal",children:e.jsx(f,{$size:"2em","aria-label":"Loading"})}},i={args:{isLoading:!1}},K=["Primary","SpinnerLoaderExample","Complete"];var n,o,s;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    message: "Loading...",
    children: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" height="200px" width="200px">
        <rect fill="#3298FF" stroke="#3298FF" strokeWidth="30" strokeLinejoin="round" width="30" height="30" x="85" y="85" rx="0" ry="0">
          <animate attributeName="rx" calcMode="spline" dur="2" values="15;15;5;15;15" keySplines=".5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1" repeatCount="indefinite"></animate>
          <animate attributeName="ry" calcMode="spline" dur="2" values="15;15;10;15;15" keySplines=".5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1" repeatCount="indefinite"></animate>
          <animate attributeName="height" calcMode="spline" dur="2" values="30;30;1;30;30" keySplines=".5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1" repeatCount="indefinite"></animate>
          <animate attributeName="y" calcMode="spline" dur="2" values="40;170;40;" keySplines=".6 0 1 .4;0 .8 .2 1" repeatCount="indefinite"></animate>
        </rect>
      </svg>
  }
}`,...(s=(o=r.parameters)==null?void 0:o.docs)==null?void 0:s.source}}};var p,m,d;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    orientation: "horizontal",
    children: <Spinner $size="2em" aria-label="Loading" />
  }
}`,...(d=(m=t.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var l,c,u,g,h;i.parameters={...i.parameters,docs:{...(l=i.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    isLoading: false
  }
}`,...(u=(c=i.parameters)==null?void 0:c.docs)==null?void 0:u.source},description:{story:"When `isLoading` is false, the loading animation is replaced with a checkmark.",...(h=(g=i.parameters)==null?void 0:g.docs)==null?void 0:h.description}}};export{i as Complete,r as Primary,t as SpinnerLoaderExample,K as __namedExportsOrder,J as default};
