import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{M as n,N as r,kt as i,lt as a}from"./iframe-CiBAhhf8.js";import{c as o,i as s,l as c,r as l}from"./useObjectRef-Bwa2zFAY.js";import{i as u,n as d,r as f,t as p}from"./utils-DbZQtfJi.js";import{n as m,t as h}from"./usePress-P4O8b4Fi.js";import{n as g,r as _}from"./useRenderProps-D7VLNukv.js";import{n as v,t as y}from"./mixins-HObExfSg.js";import{t as b}from"./utils-5vOevDDd.js";import{n as x,t as ee}from"./context-DzWbn3S7.js";import{n as S,r as te}from"./Loading.context-Bx4DpqiE.js";import{n as C,r as w,t as T}from"./useFormValidationState-CAlMKA3W.js";import{i as ne,n as E,r as D,t as O}from"./useToggle-DP3bfX-C.js";import{n as k,t as A}from"./Message.component-Da_ed4n5.js";import{n as j,t as M}from"./ErrorMessage.component--bsqo458.js";import{n as N,t as P}from"./SkeletonLoader.component-DvTO2C9W.js";import{n as F,t as I}from"./useFormValidation-DJRsp_vj.js";import{a as L,i as R,t as z}from"./Inputs.styles-ivkSQMB7.js";import{n as B,t as V}from"./RequiredMarker-rre3CPKz.js";function re(e,t,n){let r=C({...e,value:t.isSelected}),{isInvalid:i,validationErrors:a,validationDetails:o}=r.displayValidation,{labelProps:s,inputProps:c,isSelected:u,isPressed:d,isDisabled:f,isReadOnly:p}=O({...e,isInvalid:i},t,n);I(e,r,n);let{isIndeterminate:m,isRequired:g,validationBehavior:_=`aria`}=e;(0,H.useEffect)(()=>{n.current&&(n.current.indeterminate=!!m)});let{pressProps:v}=h({isDisabled:f||p,onPress(){let{[T]:t}=e,{commitValidation:n}=t||r;n()}});return{labelProps:l(s,v),inputProps:{...c,checked:u,"aria-required":g&&_===`aria`||void 0,required:g&&_===`native`},isSelected:u,isPressed:d,isDisabled:f,isReadOnly:p,isInvalid:i,validationErrors:a,validationDetails:o}}var H;function U(){return(U=e((()=>{H=i(),s(),w(),F(),m(),E()})))()}var W,G,K;function q(){return(q=e((()=>{r(),y(),N(),W=n(P)`
  position: absolute;
  top: 2px;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  ${b({ltr:`left: 2px;`,rtl:`right: 2px;`})}
`,G=n.label`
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
`})))()}var J;function Y(){return(Y=e((()=>{d(),J=p()})))()}var X,Z,Q;function $(){return($=e((()=>{X=t(i(),1),ne(),U(),x(),c(),L(),q(),j(),k(),f(),Y(),g(),B(),S(),Z=a(),Q=X.forwardRef((e,t)=>{[e,t]=u(J,e,t);let{error:n,message:r,isRequired:i=!1,isInvalid:a=!1,isIndeterminate:s=!1,isReadOnly:c=!1,isDisabled:l=!1,name:d}=e,f=D(e),{direction:p}=ee(),{inputProps:m,labelProps:h}=re({...e,children:!0},f,t),{isLoading:g,loadingLabel:v}=te(e),y=o(m.id),b=o(),x=o(),S=a&&!!n,C=[m[`aria-describedby`],r?b:void 0,S?x:void 0].filter(Boolean).join(` `)||void 0,w=_({componentClassName:`aje-checkbox`,values:{isSelected:f.isSelected,isIndeterminate:s,isInvalid:a,isDisabled:l,isReadOnly:c,isRequired:i},selectors:{"data-selected":f.isSelected,"data-indeterminate":s,"data-invalid":a,"data-disabled":l,"data-readonly":c,"data-required":i,"data-loading":g},...e}),T=s?`mixed`:void 0;return(0,Z.jsxs)(K,{$rtl:p===`rtl`,...w,children:[(0,Z.jsx)(z,{...m,id:y,"aria-describedby":C,ref:t,"aria-checked":T,name:d,disabled:g||m.disabled}),(0,Z.jsxs)(G,{...h,htmlFor:y,$rtl:p===`rtl`,children:[g&&(0,Z.jsx)(W,{$rtl:p===`rtl`,title:v,children:(0,Z.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`var(--checkbox-border-radius, 0)`,ry:`var(--checkbox-border-radius, 0)`})}),w.children,i&&(0,Z.jsx)(V,{})]}),(r||S)&&(0,Z.jsxs)(R,{$prefix:`checkbox`,$rtl:p===`rtl`,children:[r&&(0,Z.jsx)(A,{id:b,children:r}),S&&(0,Z.jsx)(M,{id:x,isInvalid:!0,children:n})]})]})});try{Q.displayName=`CheckBox`,Q.__docgenInfo={description:"CheckBox Component. Accepts a `ref`",displayName:`CheckBox`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Inputs/CheckBox/CheckBox.component.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/CheckBox/CheckBox.component.tsx`,name:`CheckBoxProps`}],description:`Name of the input, submitted with form data`,name:`name`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/CheckBox/CheckBox.component.tsx`,name:`CheckBoxProps`},required:!1,tags:{},type:{name:`string`}},error:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`}],description:`Error message for the field`,name:`error`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`},required:!1,tags:{},type:{name:`ReactNode`}},message:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`}],description:`For additional information (ex. date format mm/dd/yy)`,name:`message`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`},required:!1,tags:{},type:{name:`ReactNode`}},isDisabled:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:`Field cannot be interacted with, should be de-emphasized in the UI`,name:`isDisabled`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-disabled]`},type:{name:`boolean`}},isReadOnly:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:`Field cannot be modified. Should be made to not look like a editable field`,name:`isReadOnly`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-readonly]`},type:{name:`boolean`}},isRequired:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:`Field must be interacted with. Should be indicated in the UI`,name:`isRequired`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-required]`},type:{name:`boolean`}},isInvalid:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:"Field has an error. Should be made to look like an error.\nControls whether the value of `error` is displayed",name:`isInvalid`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-invalid]`},type:{name:`boolean`}},className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderClassName<CheckBoxRenderProps>`}},style:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`style`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderStyle<CheckBoxRenderProps>`}},isLoading:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`TypeLiteral`}],description:`When loading is true, the content will be replaced with a spinner.
When it is false, the content will be shown normally`,name:`isLoading`,required:!1,tags:{},type:{name:`boolean`}},loadingLabel:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`TypeLiteral`}],description:`aria accessibility label to inform screen-readers that it is loading`,name:`loadingLabel`,required:!1,tags:{},type:{name:`string`}},slot:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/hooks/useSlottedContext.ts`,name:`SlotProps`}],description:``,name:`slot`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/hooks/useSlottedContext.ts`,name:`SlotProps`},required:!1,tags:{},type:{name:`string | null`}}},tags:{}}}catch{}})))()}export{Y as i,$ as n,J as r,Q as t};