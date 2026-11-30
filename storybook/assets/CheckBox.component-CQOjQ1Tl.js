import{r as I,g as N,R as w,j as a}from"./iframe-Bo9xiwL-.js";import{$ as V,e as P}from"./useObjectRef-DiUC--kx.js";import{$ as F,a as j}from"./useFormValidationState-CLVGCD1-.js";import{$ as L}from"./useFormValidation-jEfbY4dS.js";import{$ as z}from"./usePress-DRtqilon.js";import{$ as D,a as E}from"./useToggle-DY2ylvt-.js";import{$ as M}from"./context-Bv5OJANc.js";import{H as _,T as H}from"./Inputs.styles-BXyGmBeD.js";import{m as S}from"./mixins-CHsKzAQl.js";import{d as b}from"./utils-DqmNl-Il.js";import{S as O}from"./SkeletonLoader.component-BmH0ZJBy.js";import{c as T,u as W}from"./index-CqrU4GCL.js";import{u as U}from"./useRenderProps-BnlTWYGw.js";import{R as A}from"./RequiredMarker-CPMAB5E_.js";import{u as G}from"./Loading.context-9rk1PD52.js";import{M as J}from"./Message.component-Dh13QLZR.js";import{E as K}from"./ErrorMessage.component-weib-r9d.js";function Q(e,i,r){let s=F({...e,value:i.isSelected}),{isInvalid:n,validationErrors:d,validationDetails:m}=s.displayValidation,{labelProps:h,inputProps:u,isSelected:x,isPressed:p,isDisabled:o,isReadOnly:l}=D({...e,isInvalid:n},i,r);L(e,s,r);let{isIndeterminate:$,isRequired:c,validationBehavior:g="aria"}=e;I.useEffect(()=>{r.current&&(r.current.indeterminate=!!$)});let{pressProps:k}=z({isDisabled:o||l,onPress(){let{[j]:f}=e,{commitValidation:y}=f||s;y()}});return{labelProps:V(h,k),inputProps:{...u,checked:x,"aria-required":c&&g==="aria"||void 0,required:c&&g==="native"},isSelected:x,isPressed:p,isDisabled:o,isReadOnly:l,isInvalid:n,validationErrors:d,validationDetails:m}}const X=N(O)`
  position: absolute;
  top: 2px;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  ${b({ltr:"left: 2px;",rtl:"right: 2px;"})}
`,t=N.label`
  ${S.Regular}
  display: inline-block;
  cursor: pointer;
  position: relative;
  line-height: 1.5;

  font-size: var(--checkbox-label-font-size);
  color: var(--checkbox-text-clr);
  min-height: var(--checkbox-label-height);

  ${b({ltr:"padding-left: calc(var(--checkbox-size) + var(--checkbox-label-spacing));",rtl:"padding-right: calc(var(--checkbox-size) + var(--checkbox-label-spacing));"})}

  /* :before contains the box in the "checkbox" */
  &:before {
    content: "";
    position: absolute;
    top: 2px;
    width: var(--checkbox-size);
    height: var(--checkbox-size);
    box-sizing: border-box;
    background-color: var(--checkbox-bg-clr);
    ${S.Border("checkbox")}
    ${b({ltr:"left: 2px",rtl:"right: 2px"})}
  }

  /* :after contains the checkmark in the "checkbox" */
  &:after {
    content: "";
    position: absolute;
    display: none;
  }
`,Y=N.div`
  ${S.ToggleInputLike(t)}

  &[data-selected] ${t}, &[data-indeterminate] ${t} {
    &:before {
      --checkbox-bg-clr: var(--checkbox-checked);
      --checkbox-border-clr: var(--checkbox-checked);
    }

    &:after {
      display: block;
      border: solid var(--checkbox-icon-clr);
    }
  }

  &[data-selected] ${t} {
    &:after {
      top: 5px;
      width: 4px;
      height: 9px;
      border-width: 0 2px 2px 0;
      transform: rotate(45deg);
      ${b({ltr:"left: 9px;",rtl:"right: 9px;"})}
    }
  }

  &[data-indeterminate] ${t} {
    &:after {
      top: 3px;
      width: 12px;
      height: 8px;
      border-width: 0 0px 2px 0;
      transform: none;
      ${b({ltr:"left: 6px;",rtl:"right: 6px;"})}
    }
  }

  &[data-disabled] ${t}, &[data-disabled] ${t}:before {
    cursor: auto;
    opacity: 0.5;
  }

  &[data-loading] ${t} {
    cursor: auto;

    &:before,
    &:after {
      visibility: hidden;
    }
  }
`,Z=T(),R=w.forwardRef((e,i)=>{[e,i]=W(Z,e,i);const{error:r,message:s,isRequired:n=!1,isInvalid:d=!1,isIndeterminate:m=!1,isReadOnly:h=!1,isDisabled:u=!1,name:x}=e,p=E(e),{direction:o}=M(),{inputProps:l,labelProps:$}=Q({...e,children:!0},p,i),{isLoading:c,loadingLabel:g}=G(e),k=P(l.id),f=P(),y=P(),v=d&&!!r,q=[l["aria-describedby"],s?f:void 0,v?y:void 0].filter(Boolean).join(" ")||void 0,C=U({componentClassName:"aje-checkbox",values:{isSelected:p.isSelected,isIndeterminate:m,isInvalid:d,isDisabled:u,isReadOnly:h,isRequired:n},selectors:{"data-selected":p.isSelected,"data-indeterminate":m,"data-invalid":d,"data-disabled":u,"data-readonly":h,"data-required":n,"data-loading":c},...e}),B=m?"mixed":void 0;return a.jsxs(Y,{$rtl:o==="rtl",...C,children:[a.jsx(_,{...l,id:k,"aria-describedby":q,ref:i,"aria-checked":B,name:x,disabled:c||l.disabled}),a.jsxs(t,{...$,htmlFor:k,$rtl:o==="rtl",children:[c&&a.jsx(X,{$rtl:o==="rtl",title:g,children:a.jsx("rect",{x:"0",y:"0",width:"100%",height:"100%",rx:"var(--checkbox-border-radius, 0)",ry:"var(--checkbox-border-radius, 0)"})}),C.children,n&&a.jsx(A,{})]}),(s||v)&&a.jsxs(H,{$prefix:"checkbox",$rtl:o==="rtl",children:[s&&a.jsx(J,{id:f,children:s}),v&&a.jsx(K,{id:y,isInvalid:!0,children:r})]})]})});try{R.displayName="CheckBox",R.__docgenInfo={description:"CheckBox Component. Accepts a `ref`",displayName:"CheckBox",filePath:"/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Inputs/CheckBox/CheckBox.component.tsx",methods:[],props:{name:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/components/Inputs/CheckBox/CheckBox.component.tsx",name:"CheckBoxProps"}],description:"Name of the input, submitted with form data",name:"name",parent:{fileName:"atomic-libs/packages/atomic-elements/src/components/Inputs/CheckBox/CheckBox.component.tsx",name:"CheckBoxProps"},required:!1,tags:{},type:{name:"string"}},error:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"}],description:"Error message for the field",name:"error",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"},required:!1,tags:{},type:{name:"ReactNode"}},message:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"}],description:"For additional information (ex. date format mm/dd/yy)",name:"message",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"},required:!1,tags:{},type:{name:"ReactNode"}},isDisabled:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"}],description:"Field cannot be interacted with, should be de-emphasized in the UI",name:"isDisabled",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"},required:!1,tags:{selector:"[data-disabled]"},type:{name:"boolean"}},isReadOnly:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"}],description:"Field cannot be modified. Should be made to not look like a editable field",name:"isReadOnly",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"},required:!1,tags:{selector:"[data-readonly]"},type:{name:"boolean"}},isRequired:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"}],description:"Field must be interacted with. Should be indicated in the UI",name:"isRequired",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"},required:!1,tags:{selector:"[data-required]"},type:{name:"boolean"}},isInvalid:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"}],description:"Field has an error. Should be made to look like an error.\nControls whether the value of `error` is displayed",name:"isInvalid",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"},required:!1,tags:{selector:"[data-invalid]"},type:{name:"boolean"}},className:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"}],description:"",name:"className",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"},required:!1,tags:{},type:{name:"RenderClassName<CheckBoxRenderProps>"}},style:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"}],description:"",name:"style",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"},required:!1,tags:{},type:{name:"RenderStyle<CheckBoxRenderProps>"}},isLoading:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"TypeLiteral"}],description:`When loading is true, the content will be replaced with a spinner.
When it is false, the content will be shown normally`,name:"isLoading",required:!1,tags:{},type:{name:"boolean"}},loadingLabel:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"TypeLiteral"}],description:"aria accessibility label to inform screen-readers that it is loading",name:"loadingLabel",required:!1,tags:{},type:{name:"string"}},slot:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/hooks/useSlottedContext.ts",name:"SlotProps"}],description:"",name:"slot",parent:{fileName:"atomic-libs/packages/atomic-elements/src/hooks/useSlottedContext.ts",name:"SlotProps"},required:!1,tags:{},type:{name:"string | null"}}},tags:{}}}catch{}export{R as C,Z as a};
