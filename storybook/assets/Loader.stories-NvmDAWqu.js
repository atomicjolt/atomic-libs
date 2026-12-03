import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{dt as t,n,r}from"./iframe-CW8RFhQs.js";import{n as i,t as a}from"./Loader.component-CutddrE_.js";import{n as o,t as s}from"./Spinner.component-B_dA46p9.js";import{C as c,t as l,v as u}from"./helpers-DST35PLU.js";var d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),c(),o(),d=t(),f=r.meta({title:`Feedback/Loading/Loader`,component:a,argTypes:{...l,...u,isLoading:{control:`boolean`,table:{category:`State`}},children:{...u.children,description:"The loading animation, shown while `isLoading` is true. When loading finishes a `Checkmark` replaces it, unless `children` is a function: it's called with `{ isLoading }` and its result is rendered in both states."}}}),p=f.story({args:{message:`Loading...`,children:(0,d.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 200 200`,height:`200px`,width:`200px`,children:(0,d.jsxs)(`rect`,{fill:`#3298FF`,stroke:`#3298FF`,strokeWidth:`30`,strokeLinejoin:`round`,width:`30`,height:`30`,x:`85`,y:`85`,rx:`0`,ry:`0`,children:[(0,d.jsx)(`animate`,{attributeName:`rx`,calcMode:`spline`,dur:`2`,values:`15;15;5;15;15`,keySplines:`.5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1`,repeatCount:`indefinite`}),(0,d.jsx)(`animate`,{attributeName:`ry`,calcMode:`spline`,dur:`2`,values:`15;15;10;15;15`,keySplines:`.5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1`,repeatCount:`indefinite`}),(0,d.jsx)(`animate`,{attributeName:`height`,calcMode:`spline`,dur:`2`,values:`30;30;1;30;30`,keySplines:`.5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1`,repeatCount:`indefinite`}),(0,d.jsx)(`animate`,{attributeName:`y`,calcMode:`spline`,dur:`2`,values:`40;170;40;`,keySplines:`.6 0 1 .4;0 .8 .2 1`,repeatCount:`indefinite`})]})})}}),m=f.story({args:{...p.input.args,orientation:`horizontal`,children:(0,d.jsx)(s,{$size:`2em`,"aria-label":`Loading`})}}),h=f.story({args:{isLoading:!1}}),g=[`Primary`,`SpinnerLoaderExample`,`Complete`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    message: "Loading...",
    children: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 200 200"
        height="200px"
        width="200px"
      >
        <rect
          fill="#3298FF"
          stroke="#3298FF"
          strokeWidth="30"
          strokeLinejoin="round"
          width="30"
          height="30"
          x="85"
          y="85"
          rx="0"
          ry="0"
        >
          <animate
            attributeName="rx"
            calcMode="spline"
            dur="2"
            values="15;15;5;15;15"
            keySplines=".5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1"
            repeatCount="indefinite"
          ></animate>
          <animate
            attributeName="ry"
            calcMode="spline"
            dur="2"
            values="15;15;10;15;15"
            keySplines=".5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1"
            repeatCount="indefinite"
          ></animate>
          <animate
            attributeName="height"
            calcMode="spline"
            dur="2"
            values="30;30;1;30;30"
            keySplines=".5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1"
            repeatCount="indefinite"
          ></animate>
          <animate
            attributeName="y"
            calcMode="spline"
            dur="2"
            values="40;170;40;"
            keySplines=".6 0 1 .4;0 .8 .2 1"
            repeatCount="indefinite"
          ></animate>
        </rect>
      </svg>
    ),
  },
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    orientation: "horizontal",
    children: <Spinner $size="2em" aria-label="Loading" />,
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    isLoading: false,
  },
})`,...h.input.parameters?.docs?.source},description:{story:"When `isLoading` is false, the loading animation is replaced with a checkmark.",...h.input.parameters?.docs?.description}}}})))()}_();export{h as Complete,p as Primary,m as SpinnerLoaderExample,g as __namedExportsOrder};