import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-CBLuKBTp.js";import{n,t as r}from"./Loader.component-CPztus1M.js";import{n as i,t as a}from"./Spinner.component-B6zQ36gL.js";import{t as o,w as s,y as c}from"./helpers-BR_MiSuH.js";var l,u,d,f,p,m;function h(){return(h=e((()=>{n(),s(),i(),l=t(),u={title:`Feedback/Loading/Loader`,component:r,argTypes:{...o,...c,isLoading:{control:`boolean`,table:{category:`State`}},children:{...c.children,description:"The loading animation, shown while `isLoading` is true. When loading finishes a `Checkmark` replaces it, unless `children` is a function: it's called with `{ isLoading }` and its result is rendered in both states."}}},d={args:{message:`Loading...`,children:(0,l.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 200 200`,height:`200px`,width:`200px`,children:(0,l.jsxs)(`rect`,{fill:`#3298FF`,stroke:`#3298FF`,strokeWidth:`30`,strokeLinejoin:`round`,width:`30`,height:`30`,x:`85`,y:`85`,rx:`0`,ry:`0`,children:[(0,l.jsx)(`animate`,{attributeName:`rx`,calcMode:`spline`,dur:`2`,values:`15;15;5;15;15`,keySplines:`.5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1`,repeatCount:`indefinite`}),(0,l.jsx)(`animate`,{attributeName:`ry`,calcMode:`spline`,dur:`2`,values:`15;15;10;15;15`,keySplines:`.5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1`,repeatCount:`indefinite`}),(0,l.jsx)(`animate`,{attributeName:`height`,calcMode:`spline`,dur:`2`,values:`30;30;1;30;30`,keySplines:`.5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1`,repeatCount:`indefinite`}),(0,l.jsx)(`animate`,{attributeName:`y`,calcMode:`spline`,dur:`2`,values:`40;170;40;`,keySplines:`.6 0 1 .4;0 .8 .2 1`,repeatCount:`indefinite`})]})})}},f={args:{...d.args,orientation:`horizontal`,children:(0,l.jsx)(a,{$size:`2em`,"aria-label":`Loading`})}},p={args:{isLoading:!1}},m=[`Primary`,`SpinnerLoaderExample`,`Complete`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    orientation: "horizontal",
    children: <Spinner $size="2em" aria-label="Loading" />
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: false
  }
}`,...p.parameters?.docs?.source},description:{story:"When `isLoading` is false, the loading animation is replaced with a checkmark.",...p.parameters?.docs?.description}}}})))()}h();export{p as Complete,d as Primary,f as SpinnerLoaderExample,m as __namedExportsOrder,u as default};