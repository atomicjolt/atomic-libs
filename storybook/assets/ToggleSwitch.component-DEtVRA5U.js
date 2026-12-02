import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{M as n,N as r,k as i,kt as a,lt as o}from"./iframe-sb4HCJml.js";import{t as s}from"./classnames-ByQ139WD.js";import{n as c,r as l,t as u}from"./useRenderProps-Bf7eB0ye.js";import{n as d,t as f}from"./mixins-BtuNUNEi.js";import{n as p,t as m}from"./useFocusRing-CEvYi1ZE.js";import{r as h,t as g}from"./VisuallyHidden-Lff_Mv9I.js";import{n as _,r as v}from"./Loading.context-DKO25Ttv.js";import{i as y,n as b,r as x,t as S}from"./useToggle-CmAgXLNo.js";import{n as C,t as w}from"./useForwardedRef-vDE2oeIT.js";import{n as T,t as E}from"./SkeletonLoader.component-COjWbt3h.js";import{n as D,t as O}from"./util-CBlVdlbo.js";function k(e,t,n){let{labelProps:r,inputProps:i,isSelected:a,isPressed:o,isDisabled:s,isReadOnly:c}=S(e,t,n);return{labelProps:r,inputProps:{...i,role:`switch`,checked:a},isSelected:a,isPressed:o,isDisabled:s,isReadOnly:c}}function A(){return(A=e((()=>{b()})))()}var j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{r(),f(),T(),j=n(E)`
  width: calc(var(--toggle-size) * 1.666);
  height: var(--toggle-size);
  display: inline-block;
`,M=i`
  0% {
    transform: translateX(0) scale(1, 1);
  }
  50% {
    transform: translateX(calc(var(--toggle-travel) / 2)) scale(1.25, 0.8);
  }
  100% {
    transform: translateX(var(--toggle-travel)) scale(1, 1);
  }
`,N=i`
  0% {
    transform: translateX(var(--toggle-travel)) scale(1, 1);
  }
  50% {
    transform: translateX(calc(var(--toggle-travel) / 2)) scale(1.25, 0.8);
  }
  100% {
    transform: translateX(0) scale(1, 1);
  }
`,P=i`
  0% {
    content: "\\e5cd";
  }
  50% {
    content: "\\e15b";
  }
  100% {
    content: "\\e5ca";
  }
`,F=i`
  0% {
    content: "\e5ca";
  }
  50% {
    content: "\\e15b";
  }
  100% {
    content: "\\e5cd";
  }
`,I=n.div`
  ${d.FocusVisible(2)}
  position: relative;
  width: calc(var(--toggle-size) * 1.666);
  height: var(--toggle-size);
  border-radius: calc(var(--toggle-size) / 2);
  background-color: var(--toggle-unchecked);
  transition: background-color 200ms linear;
  overflow: hidden;
`,L=n.span`
  ${d.Bold}
  display: inline-flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  position: relative;
  font-size: 1.3rem;
  line-height: 1.5;
  color: var(--text-clr);

  &.is-checked ${I} {
    background-color: var(--toggle-checked);

    i {
      transform: translateX(var(--toggle-travel)) scale(1, 1);
      border-color: var(--toggle-checked);

      &::before {
        color: var(--toggle-checked);
        translate: translateX(var(--toggle-travel)) scale(1, 1);
        content: "\\e5ca";
      }
    }
  }

  &.check-animation ${I} {
    background-color: var(--toggle-checked);
    i {
      animation: ${M} 200ms linear forwards;
      border-color: var(--toggle-checked);

      &::before {
        animation: ${P} 200ms linear forwards;
        color: var(--toggle-checked);
      }
    }
  }

  &.uncheck-animation ${I} {
    background-color: var(--toggle-unchecked);
    i {
      animation: ${N} 200ms linear forwards;
      border-color: var(--toggle-unchecked);

      &::before {
        animation: ${F} 200ms linear forwards;
        color: var(--text-clr-secondary);
      }
    }
  }
`,R=n.label`
  &[data-invalid] ${I} {
    background-color: var(--toggle-error);

    i {
      border-color: var(--toggle-error);

      &::before {
        color: var(--toggle-error);
      }
    }
  }

  &[data-disabled] {
    cursor: auto;
    opacity: 0.5;
  }
`,z=n.i`
  position: absolute;
  top: 0;
  left: 0;
  width: var(--toggle-size);
  height: var(--toggle-size);
  border-radius: 50%;
  box-sizing: border-box;
  background-color: var(--background-clr);
  border: 3px solid var(--toggle-unchecked);
  transform-origin: left center;
  transition: border-color 200ms linear;
  display: flex;
  margin: auto;

  &::before {
    content: "\\e5cd";
    align-self: center;
    margin: auto;
    font-size: 1.4rem;
    font-family: "Material Icons";
    font-style: normal;
    line-height: 1;
    color: var(--text-clr-secondary);
    z-index: 2;
  }
`})))()}var V,H,U,W;function G(){return(G=e((()=>{V=t(a(),1),H=t(s(),1),y(),A(),h(),B(),w(),O(),m(),c(),_(),U=o(),W=V.forwardRef((e,t)=>{let n=x(e),r=C(t),{inputProps:i,labelProps:a,isSelected:o}=k(e,n,r),{focusProps:s,isFocusVisible:c}=p(),d=D(n.isSelected),{childrenPosition:f=`left`}=e,{isLoading:m,loadingLabel:h}=v(e),_=l({componentClassName:`aje-toggle-switch`,...e,selectors:{...u(e),"data-loading":m}});return(0,U.jsx)(R,{..._,children:(0,U.jsxs)(L,{...a,className:(0,H.default)(`aje-toggle-switch__label`,{"check-animation":o&&d,"uncheck-animation":!o&&d,"is-checked":o&&!d}),children:[(0,U.jsx)(g,{children:(0,U.jsx)(`input`,{...i,...s,ref:r,disabled:m||i.disabled})}),f===`left`&&_.children,m?(0,U.jsx)(j,{title:h,children:(0,U.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`calc(var(--toggle-size) / 2)`,ry:`calc(var(--toggle-size) / 2)`})}):(0,U.jsx)(I,{"data-focus-visible":c,children:(0,U.jsx)(z,{})}),f===`right`&&_.children]})})});try{W.displayName=`ToggleSwitch`,W.__docgenInfo={description:`A Toggle Switch is similar to a checkbox, but represents on/off values as opposed to selection.`,displayName:`ToggleSwitch`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Inputs/ToggleSwitch/ToggleSwitch.component.tsx`,methods:[],props:{childrenPosition:{defaultValue:{value:`"left"`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/ToggleSwitch/ToggleSwitch.component.tsx`,name:`ToggleSwitchProps`}],description:`The position of the children relative to the switch`,name:`childrenPosition`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/ToggleSwitch/ToggleSwitch.component.tsx`,name:`ToggleSwitchProps`},required:!1,tags:{default:`"left"`},type:{name:`enum`,raw:`"left" | "right"`,value:[{value:`"left"`},{value:`"right"`}]}},name:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldDomProps`}],description:`Name of the Field`,name:`name`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldDomProps`},required:!1,tags:{},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`}],description:`Add classes to the root element of the component.
Refer to this for possible values: https://github.com/JedWatson/classnames#readme`,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`},required:!1,tags:{},type:{name:`Argument | Argument[]`}},id:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`DomProps`}],description:`Unique id for the component`,name:`id`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`DomProps`},required:!1,tags:{},type:{name:`string`}},isDisabled:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:`Field cannot be interacted with, should be de-emphasized in the UI`,name:`isDisabled`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-disabled]`},type:{name:`boolean`}},isInvalid:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:"Field has an error. Should be made to look like an error.\nControls whether the value of `error` is displayed",name:`isInvalid`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-invalid]`},type:{name:`boolean`}},isLoading:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`TypeLiteral`}],description:`When loading is true, the content will be replaced with a spinner.
When it is false, the content will be shown normally`,name:`isLoading`,required:!1,tags:{},type:{name:`boolean`}},loadingLabel:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`TypeLiteral`}],description:`aria accessibility label to inform screen-readers that it is loading`,name:`loadingLabel`,required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}export{G as n,W as t};