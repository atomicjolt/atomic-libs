import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as n,R as r,dt as i,z as a}from"./iframe-C6lAKzM7.js";import{c as o,i as s,l as c,r as l}from"./useObjectRef-D5It9kA4.js";import{i as u,n as d,r as f,t as p}from"./utils-DjgPcKLv.js";import{n as m,t as h}from"./usePress-D2CeNPCr.js";import{n as g,r as _}from"./useRenderProps-Du_HMM6L.js";import{n as v,t as y}from"./mixins-DSscM5IM.js";import{t as b}from"./utils-5vOevDDd.js";import{n as x,t as ee}from"./context-Dg7Loue_.js";import{n as S,r as te}from"./Loading.context-BlO6NcUQ.js";import{n as C,r as w,t as T}from"./useFormValidationState-3OQHIdif.js";import{i as E,n as D,r as O,t as k}from"./useToggle-CSmDYOXM.js";import{n as A,t as j}from"./Message.component-CmpHmzOA.js";import{n as M,t as N}from"./ErrorMessage.component-CWPVeq3I.js";import{n as P,t as F}from"./SkeletonLoader.component-DfNH0_tU.js";import{n as I,t as L}from"./useFormValidation-CMZf_ARC.js";import{a as R,i as z,t as B}from"./Inputs.styles-C-146M62.js";import{n as V,t as ne}from"./RequiredMarker-BxrAG3sK.js";function re(e,t,n){let r=C({...e,value:t.isSelected}),{isInvalid:i,validationErrors:a,validationDetails:o}=r.displayValidation,{labelProps:s,inputProps:c,isSelected:u,isPressed:d,isDisabled:f,isReadOnly:p}=k({...e,isInvalid:i},t,n);L(e,r,n);let{isIndeterminate:m,isRequired:g,validationBehavior:_=`aria`}=e;(0,H.useEffect)(()=>{n.current&&(n.current.indeterminate=!!m)});let{pressProps:v}=h({isDisabled:f||p,onPress(){let{[T]:t}=e,{commitValidation:n}=t||r;n()}});return{labelProps:l(s,v),inputProps:{...c,checked:u,"aria-required":g&&_===`aria`||void 0,required:g&&_===`native`},isSelected:u,isPressed:d,isDisabled:f,isReadOnly:p,isInvalid:i,validationErrors:a,validationDetails:o}}var H;function U(){return(U=e((()=>{H=n(),s(),w(),I(),m(),D()})))()}var W,G,K;function q(){return(q=e((()=>{a(),y(),P(),W=r(F)`
  position: absolute;
  top: 2px;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  ${b({ltr:`left: 2px;`,rtl:`right: 2px;`})}
`,G=r.label`
  ${v.Regular}
  display: inline-block;
  cursor: pointer;
  position: relative;
  line-height: 1.5;

  font-size: var(--checkbox-label-font-size);
  color: var(--checkbox-text-clr);
  min-height: var(--checkbox-label-height);

  ${b({ltr:`padding-left: calc(var(--checkbox-size) + var(--checkbox-label-spacing));`,rtl:`padding-right: calc(var(--checkbox-size) + var(--checkbox-label-spacing));`})}

  /* :before contains the box in the "checkbox" */
  &:before {
    content: "";
    position: absolute;
    top: 2px;
    width: var(--checkbox-size);
    height: var(--checkbox-size);
    box-sizing: border-box;
    background-color: var(--checkbox-bg-clr);
    ${v.Border(`checkbox`)}
    ${b({ltr:`left: 2px`,rtl:`right: 2px`})}
  }

  /* :after contains the checkmark in the "checkbox" */
  &:after {
    content: "";
    position: absolute;
    display: none;
  }
`,K=r.div`
  ${v.ToggleInputLike(G)}

  &[data-selected] ${G}, &[data-indeterminate] ${G} {
    &:before {
      --checkbox-bg-clr: var(--checkbox-checked);
      --checkbox-border-clr: var(--checkbox-checked);
    }

    &:after {
      display: block;
      border: solid var(--checkbox-icon-clr);
    }
  }

  &[data-selected] ${G} {
    &:after {
      top: 5px;
      width: 4px;
      height: 9px;
      border-width: 0 2px 2px 0;
      transform: rotate(45deg);
      ${b({ltr:`left: 9px;`,rtl:`right: 9px;`})}
    }
  }

  &[data-indeterminate] ${G} {
    &:after {
      top: 3px;
      width: 12px;
      height: 8px;
      border-width: 0 0px 2px 0;
      transform: none;
      ${b({ltr:`left: 6px;`,rtl:`right: 6px;`})}
    }
  }

  &[data-disabled] ${G}, &[data-disabled] ${G}:before {
    cursor: auto;
    opacity: 0.5;
  }

  &[data-loading] ${G} {
    cursor: auto;

    &:before,
    &:after {
      visibility: hidden;
    }
  }
`})))()}var J;function Y(){return(Y=e((()=>{d(),J=p()})))()}var X,Z,Q;function $(){return($=e((()=>{X=t(n(),1),E(),U(),x(),c(),R(),q(),M(),A(),f(),Y(),g(),V(),S(),Z=i(),Q=X.forwardRef((e,t)=>{[e,t]=u(J,e,t);let{error:n,message:r,isRequired:i=!1,isInvalid:a=!1,isIndeterminate:s=!1,isReadOnly:c=!1,isDisabled:l=!1,name:d}=e,f=O(e),{direction:p}=ee(),{inputProps:m,labelProps:h}=re({...e,children:!0},f,t),{isLoading:g,loadingLabel:v}=te(e),y=o(m.id),b=o(),x=o(),S=a&&!!n,C=[m[`aria-describedby`],r?b:void 0,S?x:void 0].filter(Boolean).join(` `)||void 0,w=_({componentClassName:`aje-checkbox`,values:{isSelected:f.isSelected,isIndeterminate:s,isInvalid:a,isDisabled:l,isReadOnly:c,isRequired:i},selectors:{"data-selected":f.isSelected,"data-indeterminate":s,"data-invalid":a,"data-disabled":l,"data-readonly":c,"data-required":i,"data-loading":g},...e}),T=s?`mixed`:void 0;return(0,Z.jsxs)(K,{$rtl:p===`rtl`,...w,children:[(0,Z.jsx)(B,{...m,id:y,"aria-describedby":C,ref:t,"aria-checked":T,name:d,disabled:g||m.disabled}),(0,Z.jsxs)(G,{...h,htmlFor:y,$rtl:p===`rtl`,children:[g&&(0,Z.jsx)(W,{$rtl:p===`rtl`,title:v,children:(0,Z.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`var(--checkbox-border-radius, 0)`,ry:`var(--checkbox-border-radius, 0)`})}),w.children,i&&(0,Z.jsx)(ne,{})]}),(r||S)&&(0,Z.jsxs)(z,{$prefix:`checkbox`,$rtl:p===`rtl`,children:[r&&(0,Z.jsx)(j,{id:b,children:r}),S&&(0,Z.jsx)(N,{id:x,isInvalid:!0,children:n})]})]})})})))()}export{Y as i,$ as n,J as r,Q as t};