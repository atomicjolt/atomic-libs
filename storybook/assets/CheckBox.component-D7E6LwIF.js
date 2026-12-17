import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{J as n,Rt as r,St as i,Y as a}from"./iframe-DXHPnTil.js";import{c as o,i as s,l as c,r as l}from"./useObjectRef-BKU6Sz5l.js";import{i as u,n as d,r as f,t as p}from"./utils-Y9KeazpX.js";import{n as m,t as h}from"./usePress-BBciuGv6.js";import{a as g,o as _}from"./useRenderProps-95c_LSnC.js";import{n as v,t as y}from"./mixins-BsQlm3PN.js";import{n as b,t as ee}from"./context-DI4n8Lrx.js";import{t as x}from"./utils-5vOevDDd.js";import{n as S,r as te}from"./Loading.context-Bd2jAU23.js";import{n as C,r as w,t as T}from"./useFormValidationState-BmNkbSmk.js";import{i as E,n as D,r as O,t as k}from"./useToggle-DxvX2ZuK.js";import{n as A,t as j}from"./Message.component-CR-KQ3zK.js";import{n as M,t as N}from"./ErrorMessage.component-DCcW-3Vl.js";import{n as P,t as F}from"./SkeletonLoader.component-DrBobItW.js";import{n as I,t as L}from"./useFormValidation-B9kzsj5-.js";import{a as R,i as z,n as B,r as V,t as ne}from"./RequiredMarker-Bpr_bGSo.js";function re(e,t,n){let r=C({...e,value:t.isSelected}),{isInvalid:i,validationErrors:a,validationDetails:o}=r.displayValidation,{labelProps:s,inputProps:c,isSelected:u,isPressed:d,isDisabled:f,isReadOnly:p}=k({...e,isInvalid:i},t,n);L(e,r,n);let{isIndeterminate:m,isRequired:g,validationBehavior:_=`aria`}=e;(0,H.useEffect)(()=>{n.current&&(n.current.indeterminate=!!m)});let{pressProps:v}=h({isDisabled:f||p,onPress(){let{[T]:t}=e,{commitValidation:n}=t||r;n()}});return{labelProps:l(s,v),inputProps:{...c,checked:u,"aria-required":g&&_===`aria`||void 0,required:g&&_===`native`},isSelected:u,isPressed:d,isDisabled:f,isReadOnly:p,isInvalid:i,validationErrors:a,validationDetails:o}}var H;function U(){return(U=e((()=>{H=r(),s(),w(),I(),m(),D()})))()}var W,G,K;function q(){return(q=e((()=>{a(),y(),P(),W=n(F)`
  position: absolute;
  top: 2px;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  ${x({ltr:`left: 2px;`,rtl:`right: 2px;`})}
`,G=n.label`
  ${v.Regular}
  display: inline-block;
  cursor: pointer;
  position: relative;
  line-height: 1.5;

  font-size: var(--checkbox-label-font-size);
  color: var(--checkbox-text-clr);
  min-height: var(--checkbox-label-height);

  ${x({ltr:`padding-left: calc(var(--checkbox-size) + var(--checkbox-label-spacing));`,rtl:`padding-right: calc(var(--checkbox-size) + var(--checkbox-label-spacing));`})}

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
    ${x({ltr:`left: 2px`,rtl:`right: 2px`})}
  }

  /* :after contains the checkmark in the "checkbox" */
  &:after {
    content: "";
    position: absolute;
    display: none;
  }
`,K=n.div`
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
      ${x({ltr:`left: 9px;`,rtl:`right: 9px;`})}
    }
  }

  &[data-indeterminate] ${G} {
    &:after {
      top: 3px;
      width: 12px;
      height: 8px;
      border-width: 0 0px 2px 0;
      transform: none;
      ${x({ltr:`left: 6px;`,rtl:`right: 6px;`})}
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
`})))()}var J;function Y(){return(Y=e((()=>{d(),J=p()})))()}var X,Z,Q;function $(){return($=e((()=>{X=t(r(),1),E(),U(),b(),c(),R(),q(),M(),A(),f(),Y(),g(),B(),S(),Z=i(),Q=X.forwardRef((e,t)=>{[e,t]=u(J,e,t);let{error:n,message:r,isRequired:i=!1,isInvalid:a=!1,isIndeterminate:s=!1,isReadOnly:c=!1,isDisabled:l=!1,name:d}=e,f=O(e),{direction:p}=ee(),{inputProps:m,labelProps:h}=re({...e,children:!0},f,t),{isLoading:g,loadingLabel:v}=te(e),y=o(m.id),b=o(),x=o(),S=a&&!!n,C=[m[`aria-describedby`],r?b:void 0,S?x:void 0].filter(Boolean).join(` `)||void 0,w=_({componentClassName:`aje-checkbox`,values:{isSelected:f.isSelected,isIndeterminate:s,isInvalid:a,isDisabled:l,isReadOnly:c,isRequired:i},selectors:{"data-selected":f.isSelected,"data-indeterminate":s,"data-invalid":a,"data-disabled":l,"data-readonly":c,"data-required":i,"data-loading":g},...e}),T=s?`mixed`:void 0;return(0,Z.jsxs)(K,{$rtl:p===`rtl`,...w,children:[(0,Z.jsx)(V,{...m,id:y,"aria-describedby":C,ref:t,"aria-checked":T,name:d,disabled:g||m.disabled}),(0,Z.jsxs)(G,{...h,htmlFor:y,$rtl:p===`rtl`,children:[g&&(0,Z.jsx)(W,{$rtl:p===`rtl`,title:v,children:(0,Z.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`var(--checkbox-border-radius, 0)`,ry:`var(--checkbox-border-radius, 0)`})}),w.children,i&&(0,Z.jsx)(ne,{})]}),(r||S)&&(0,Z.jsxs)(z,{$prefix:`checkbox`,$rtl:p===`rtl`,children:[r&&(0,Z.jsx)(j,{id:b,children:r}),S&&(0,Z.jsx)(N,{id:x,isInvalid:!0,children:n})]})]})})})))()}export{Y as i,$ as n,J as r,Q as t};