import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{St as t,n,r}from"./iframe-CAYbBX0I.js";import{n as i,t as a}from"./Spinner.component-DUdviuj3.js";import{n as o,t as s}from"./Loader.component-sA_G2w1u.js";var c,l,u,d,f,p;function m(){return(m=e((()=>{n(),o(),i(),c=t(),l=r.meta({title:`Feedback/Loading/Loader`,component:s,argTypes:{isLoading:{control:`boolean`,table:{category:`State`}},children:{description:"The loading animation, shown while `isLoading` is true. When loading finishes a `Checkmark` replaces it, unless `children` is a function: it's called with `{ isLoading }` and its result is rendered in both states."}}}),u=l.story({args:{message:`Loading...`,children:(0,c.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 200 200`,height:`200px`,width:`200px`,children:(0,c.jsxs)(`rect`,{fill:`#3298FF`,stroke:`#3298FF`,strokeWidth:`30`,strokeLinejoin:`round`,width:`30`,height:`30`,x:`85`,y:`85`,rx:`0`,ry:`0`,children:[(0,c.jsx)(`animate`,{attributeName:`rx`,calcMode:`spline`,dur:`2`,values:`15;15;5;15;15`,keySplines:`.5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1`,repeatCount:`indefinite`}),(0,c.jsx)(`animate`,{attributeName:`ry`,calcMode:`spline`,dur:`2`,values:`15;15;10;15;15`,keySplines:`.5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1`,repeatCount:`indefinite`}),(0,c.jsx)(`animate`,{attributeName:`height`,calcMode:`spline`,dur:`2`,values:`30;30;1;30;30`,keySplines:`.5 0 .5 1;.8 0 1 .2;0 .8 .2 1;.5 0 .5 1`,repeatCount:`indefinite`}),(0,c.jsx)(`animate`,{attributeName:`y`,calcMode:`spline`,dur:`2`,values:`40;170;40;`,keySplines:`.6 0 1 .4;0 .8 .2 1`,repeatCount:`indefinite`})]})})}}),d=l.story({args:{...u.input.args,orientation:`horizontal`,children:(0,c.jsx)(a,{$size:`2em`,"aria-label":`Loading`})}}),f=l.story({args:{isLoading:!1}}),p=[`Primary`,`SpinnerLoaderExample`,`Complete`],u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    orientation: "horizontal",
    children: <Spinner $size="2em" aria-label="Loading" />,
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    isLoading: false,
  },
})`,...f.input.parameters?.docs?.source},description:{story:"When `isLoading` is false, the loading animation is replaced with a checkmark.",...f.input.parameters?.docs?.description}}}})))()}m();export{f as Complete,u as Primary,d as SpinnerLoaderExample,p as __namedExportsOrder};