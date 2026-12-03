import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as n,F as r,R as i,dt as a,z as o}from"./iframe-Dr8HJHax.js";import{t as s}from"./classnames-ByQ139WD.js";import{n as c,r as l,t as u}from"./useRenderProps-DKVCi9C1.js";import{n as d,t as f}from"./mixins-598yE0wi.js";import{n as p,t as m}from"./useFocusRing-B_K7RclW.js";import{r as h,t as g}from"./VisuallyHidden-DEe5DfG5.js";import{n as _,r as v}from"./Loading.context-CX1GWtX4.js";import{i as y,n as b,r as x,t as S}from"./useToggle-CObq0Ajv.js";import{n as C,t as w}from"./useForwardedRef-5qCUd87j.js";import{n as T,t as E}from"./SkeletonLoader.component-alcxd5tv.js";import{n as D,t as O}from"./util-B_HR9HhT.js";function k(e,t,n){let{labelProps:r,inputProps:i,isSelected:a,isPressed:o,isDisabled:s,isReadOnly:c}=S(e,t,n);return{labelProps:r,inputProps:{...i,role:`switch`,checked:a},isSelected:a,isPressed:o,isDisabled:s,isReadOnly:c}}function A(){return(A=e((()=>{b()})))()}var j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{o(),f(),T(),j=i(E)`
  width: calc(var(--toggle-size) * 1.666);
  height: var(--toggle-size);
  display: inline-block;
`,M=r`
  0% {
    transform: translateX(0) scale(1, 1);
  }
  50% {
    transform: translateX(calc(var(--toggle-travel) / 2)) scale(1.25, 0.8);
  }
  100% {
    transform: translateX(var(--toggle-travel)) scale(1, 1);
  }
`,N=r`
  0% {
    transform: translateX(var(--toggle-travel)) scale(1, 1);
  }
  50% {
    transform: translateX(calc(var(--toggle-travel) / 2)) scale(1.25, 0.8);
  }
  100% {
    transform: translateX(0) scale(1, 1);
  }
`,P=r`
  0% {
    content: "\\e5cd";
  }
  50% {
    content: "\\e15b";
  }
  100% {
    content: "\\e5ca";
  }
`,F=r`
  0% {
    content: "\e5ca";
  }
  50% {
    content: "\\e15b";
  }
  100% {
    content: "\\e5cd";
  }
`,I=i.div`
  ${d.FocusVisible(2)}
  position: relative;
  width: calc(var(--toggle-size) * 1.666);
  height: var(--toggle-size);
  border-radius: calc(var(--toggle-size) / 2);
  background-color: var(--toggle-unchecked);
  transition: background-color 200ms linear;
  overflow: hidden;
`,L=i.span`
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
`,R=i.label`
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
`,z=i.i`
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
`})))()}var V,H,U,W;function G(){return(G=e((()=>{V=t(n(),1),H=t(s(),1),y(),A(),h(),B(),w(),O(),m(),c(),_(),U=a(),W=V.forwardRef((e,t)=>{let n=x(e),r=C(t),{inputProps:i,labelProps:a,isSelected:o}=k(e,n,r),{focusProps:s,isFocusVisible:c}=p(),d=D(n.isSelected),{childrenPosition:f=`left`}=e,{isLoading:m,loadingLabel:h}=v(e),_=l({componentClassName:`aje-toggle-switch`,...e,selectors:{...u(e),"data-loading":m}});return(0,U.jsx)(R,{..._,children:(0,U.jsxs)(L,{...a,className:(0,H.default)(`aje-toggle-switch__label`,{"check-animation":o&&d,"uncheck-animation":!o&&d,"is-checked":o&&!d}),children:[(0,U.jsx)(g,{children:(0,U.jsx)(`input`,{...i,...s,ref:r,disabled:m||i.disabled})}),f===`left`&&_.children,m?(0,U.jsx)(j,{title:h,children:(0,U.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`calc(var(--toggle-size) / 2)`,ry:`calc(var(--toggle-size) / 2)`})}):(0,U.jsx)(I,{"data-focus-visible":c,children:(0,U.jsx)(z,{})}),f===`right`&&_.children]})})})})))()}export{G as n,W as t};