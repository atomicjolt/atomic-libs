import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{M as n,N as r,kt as i,lt as a,n as o,r as s}from"./iframe-CiBAhhf8.js";import{c,i as l,l as u,r as d}from"./useObjectRef-Bwa2zFAY.js";import{i as f,n as p}from"./useFocusable-0HkIp6pt.js";import{a as m,r as h}from"./FocusScope-X74t1aG9.js";import{n as g,t as _}from"./filterDOMProps-PICRmxyX.js";import{n as v,t as y}from"./usePress-P4O8b4Fi.js";import{n as b,t as x}from"./useFormReset-C3bq5B5W.js";import{n as S,r as C}from"./useRenderProps-D7VLNukv.js";import{n as w,t as ee}from"./mixins-HObExfSg.js";import{t as T}from"./utils-5vOevDDd.js";import{n as E,t as D}from"./context-DzWbn3S7.js";import{n as te,t as ne}from"./useFocusWithin-r-Zy0cxv.js";import{n as re,t as ie}from"./useField-DNQYw89j.js";import{n as ae,r as oe}from"./Loading.context-Bx4DpqiE.js";import{n as se,r as ce}from"./useFormValidationState-CAlMKA3W.js";import{n as le,t as ue}from"./Label.component-BzyYbmWP.js";import{n as O,t as k}from"./Message.component-Da_ed4n5.js";import{n as A,t as j}from"./ErrorMessage.component--bsqo458.js";import{n as de,t as fe}from"./SkeletonLoader.component-DvTO2C9W.js";import{n as pe,t as me}from"./useFormValidation-DJRsp_vj.js";import{a as he,i as ge,t as _e}from"./Inputs.styles-ivkSQMB7.js";import{n as ve,t as ye}from"./RequiredMarker-rre3CPKz.js";function be(e){let t=(0,M.useMemo)(()=>e.name||`radio-group-${N}-${++P}`,[e.name]),[n,r]=o(e.value,e.defaultValue??null,e.onChange),[i,a]=(0,M.useState)(null),s=se({...e,value:n}),c=t=>{!e.isReadOnly&&!e.isDisabled&&(r(t),s.commitValidation())},l=s.displayValidation.isInvalid;return{...s,name:t,selectedValue:n,setSelectedValue:c,lastFocusedValue:i,setLastFocusedValue:a,isDisabled:e.isDisabled||!1,isReadOnly:e.isReadOnly||!1,isRequired:e.isRequired||!1,validationState:e.validationState||(l?`invalid`:null),isInvalid:l}}var M,N,P;function F(){return(F=e((()=>{ce(),s(),M=i(),N=Math.round(Math.random()*1e10),P=0})))()}var I;function L(){return(L=e((()=>{I=new WeakMap})))()}function xe(e,t,n){let{value:r,children:i,"aria-label":a,"aria-labelledby":o}=e,s=e.isDisabled||t.isDisabled;i==null&&a==null&&o==null&&console.warn(`If you do not provide children, you must specify an aria-label for accessibility`);let c=t.selectedValue===r,l=e=>{e.stopPropagation(),t.setSelectedValue(r)},{pressProps:u,isPressed:f}=y({isDisabled:s}),{pressProps:m,isPressed:h}=y({isDisabled:s,onPress(){var e;t.setSelectedValue(r),(e=n.current)==null||e.focus()}}),{focusableProps:g}=p(d(e,{onFocus:()=>t.setLastFocusedValue(r)}),n),v=d(u,g),b=_(e,{labelable:!0}),S=-1;t.selectedValue==null?(t.lastFocusedValue===r||t.lastFocusedValue==null)&&(S=0):t.selectedValue===r&&(S=0),s&&(S=void 0);let{name:C,descriptionId:w,errorMessageId:ee,validationBehavior:T}=I.get(t);return x(n,t.selectedValue,t.setSelectedValue),me({validationBehavior:T},t,n),{labelProps:d(m,{onClick:e=>e.preventDefault()}),inputProps:d(b,{...v,type:`radio`,name:C,tabIndex:S,disabled:s,required:t.isRequired&&T===`native`,checked:c,value:r,onChange:l,"aria-describedby":[e[`aria-describedby`],t.isInvalid?ee:null,w].filter(Boolean).join(` `)||void 0}),isDisabled:s,isSelected:c,isPressed:f||h}}function R(){return(R=e((()=>{L(),l(),g(),b(),v(),f(),pe()})))()}function Se(e,t){let{name:n,isReadOnly:r,isRequired:i,isDisabled:a,orientation:o=`vertical`,validationBehavior:s=`aria`}=e,{direction:l}=D(),{isInvalid:u,validationErrors:f,validationDetails:p}=t.displayValidation,{labelProps:m,fieldProps:g,descriptionProps:v,errorMessageProps:y}=ie({...e,labelElementType:`span`,isInvalid:t.isInvalid,errorMessage:e.errorMessage||f}),b=_(e,{labelable:!0}),{focusWithinProps:x}=ne({onBlurWithin(n){var r;(r=e.onBlur)==null||r.call(e,n),t.selectedValue||t.setLastFocusedValue(null)},onFocusWithin:e.onFocus,onFocusWithinChange:e.onFocusChange}),S=e=>{let n;switch(e.key){case`ArrowRight`:n=l===`rtl`&&o!==`vertical`?`prev`:`next`;break;case`ArrowLeft`:n=l===`rtl`&&o!==`vertical`?`next`:`prev`;break;case`ArrowDown`:n=`next`;break;case`ArrowUp`:n=`prev`;break;default:return}e.preventDefault();let r=h(e.currentTarget,{from:e.target}),i;n===`next`?(i=r.nextNode(),i||=(r.currentNode=e.currentTarget,r.firstChild())):(i=r.previousNode(),i||=(r.currentNode=e.currentTarget,r.lastChild())),i&&(i.focus(),t.setSelectedValue(i.value))},C=c(n);return I.set(t,{name:C,descriptionId:v.id,errorMessageId:y.id,validationBehavior:s}),{radioGroupProps:d(b,{role:`radiogroup`,onKeyDown:S,"aria-invalid":t.isInvalid||void 0,"aria-errormessage":e[`aria-errormessage`],"aria-readonly":r||void 0,"aria-required":i||void 0,"aria-disabled":a||void 0,"aria-orientation":o,...g,...x}),labelProps:m,descriptionProps:v,errorMessageProps:y,isInvalid:u,validationErrors:f,validationDetails:p}}function z(){return(z=e((()=>{L(),g(),u(),l(),m(),re(),te(),E()})))()}var B,V;function H(){return(H=e((()=>{B=t(i(),1),V=B.createContext(null)})))()}var U,W,G,K,q;function J(){return(J=e((()=>{r(),ee(),de(),U=n.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,W=n(fe)`
  width: 160px;
  height: var(--radio-label-height);
  display: block;
`,G=n.label`
  ${w.Regular}
  display: inline-block;
  cursor: pointer;
  position: relative;
  line-height: 1.5;

  font-size: var(--radio-label-font-size);
  color: var(--radio-text-clr);
  min-height: var(--radio-label-height);

  ${T({ltr:`padding-left: calc(var(--radio-size) + var(--radio-label-spacing));`,rtl:`padding-right: calc(var(--radio-size) + var(--radio-label-spacing));`})}

  /* :before contains the box in the "radio" */
  &:before {
    content: "";
    position: absolute;
    top: 2px;
    width: var(--radio-size);
    height: var(--radio-size);
    box-sizing: border-box;
    background-color: var(--radio-bg-clr);
    ${w.Border(`radio`)}
    ${T({ltr:`left: 2px`,rtl:`right: 2px`})}
  }

  /* :after contains the checkmark in the "radio" */
  &:after {
    content: "";
    position: absolute;
    display: none;
    top: 7px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    ${T({ltr:`left: 7px`,rtl:`right: 7px`})};
  }
`,K=n.div`
  ${w.ToggleInputLike(G)}

  &[data-selected] .aje-checkbox__label {
    &:before {
      border-color: var(--radio-checked);
    }
    &:after {
      display: block;
      background-color: var(--radio-checked);
    }
  }

  &[data-disabled] ${G}:after, &[data-disabled] ${G} {
    cursor: auto;
    opacity: 0.5;
  }
`,q=n.fieldset`
  padding: 0;
  border: none;

  &[data-disabled] {
    opacity: 0.5;
  }

  ${K} + ${K} {
    margin-top: 12px;
  }
`})))()}function Y(e){let{label:t,message:n,error:r}=e,i=be(e),{radioGroupProps:a,labelProps:o,descriptionProps:s,errorMessageProps:c}=Se(e,i),{isLoading:l,loadingLabel:u}=oe(e),d=C({componentClassName:`aje-radio-group`,...e,values:{isDisabled:i.isDisabled,isInvalid:i.isInvalid,isReadOnly:i.isReadOnly,isRequired:i.isRequired},selectors:{"data-disabled":i.isDisabled,"data-invalid":i.isInvalid,"data-readonly":i.isReadOnly,"data-required":i.isRequired}});return l?(0,X.jsxs)(q,{...a,...d,name:e.name,children:[(0,X.jsx)(ue,{as:`legend`,...o,children:t}),(0,X.jsx)(U,{children:Array.from({length:Ce}).map((e,t)=>(0,X.jsx)(W,{title:t===0?u:void 0,children:(0,X.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`4`,ry:`4`})},t))})]}):(0,X.jsxs)(q,{...a,...d,name:e.name,children:[(0,X.jsxs)(ue,{as:`legend`,...o,children:[t,i.isRequired&&(0,X.jsx)(ye,{}),n&&(0,X.jsx)(k,{...s,children:n}),r&&i.isInvalid&&(0,X.jsx)(j,{...c,isInvalid:!0,children:r})]}),(0,X.jsx)(V.Provider,{value:i,children:d.children})]})}var X,Ce;function we(){return(we=e((()=>{F(),z(),H(),J(),le(),A(),O(),S(),ve(),ae(),X=a(),Ce=3;try{Y.displayName=`RadioGroup`,Y.__docgenInfo={description:`
Radio groups should be used for a choice selection of 3-5 options. There may be a few cases where you can use
these for more than 5, but it isn't common.

- For 2 choices, use a [CheckBox](/docs/inputs-choose-state-checkbox--overview) or [ToggleSwitch](/docs/inputs-choose-state-toggleswitch--overview) instead.
- For more than 5 options, use a [Select](/docs/dropdowns-selection-select--overview) or [CustomSelect](/docs/dropdowns-selection-customselect--overview).`,displayName:`RadioGroup`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Inputs/RadioGroup/RadioGroup.component.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/RadioGroup/RadioGroup.component.tsx`,name:`RadioGroupProps`}],description:`Name of the radio inputs, submitted with form data`,name:`name`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/RadioGroup/RadioGroup.component.tsx`,name:`RadioGroupProps`},required:!1,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpTextProps`}],description:`A visible label for the field. Labels are always Sentence case.
If you do not provide a label, you should provide an aria-label or aria-labelledby attribute.`,name:`label`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpTextProps`},required:!1,tags:{},type:{name:`ReactNode`}},message:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`}],description:`For additional information (ex. date format mm/dd/yy)`,name:`message`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`},required:!1,tags:{},type:{name:`ReactNode`}},error:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`}],description:`Error message for the field`,name:`error`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`},required:!1,tags:{},type:{name:`ReactNode`}},isDisabled:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:`Field cannot be interacted with, should be de-emphasized in the UI`,name:`isDisabled`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-disabled]`},type:{name:`boolean`}},isReadOnly:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:`Field cannot be modified. Should be made to not look like a editable field`,name:`isReadOnly`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-readonly]`},type:{name:`boolean`}},isRequired:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:`Field must be interacted with. Should be indicated in the UI`,name:`isRequired`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-required]`},type:{name:`boolean`}},isInvalid:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:"Field has an error. Should be made to look like an error.\nControls whether the value of `error` is displayed",name:`isInvalid`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-invalid]`},type:{name:`boolean`}},className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderClassName<FieldStatusProps>`}},style:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`style`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderStyle<FieldStatusProps>`}},isLoading:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`TypeLiteral`}],description:`When loading is true, the content will be replaced with a spinner.
When it is false, the content will be shown normally`,name:`isLoading`,required:!1,tags:{},type:{name:`boolean`}},loadingLabel:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`TypeLiteral`}],description:`aria accessibility label to inform screen-readers that it is loading`,name:`loadingLabel`,required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}function Z(e){let{message:t,error:n}=e,r=(0,Q.useRef)(null),i=(0,Q.useContext)(V);if(!i)throw Error(`Radio components must be rendered within a RadioGroup`);let{inputProps:a,labelProps:o,...s}=xe({...e,children:!0},i,r),{direction:l}=D(),u=c(a.id),d=c(),f=c(),p=[a[`aria-describedby`],t?d:void 0,n?f:void 0].filter(Boolean).join(` `)||void 0,m=C({componentClassName:`aje-radio`,...e,values:s,selectors:{"data-selected":s.isSelected,"data-disabled":s.isDisabled,"data-pressed":s.isPressed}});return(0,$.jsxs)(K,{$rtl:l===`rtl`,...m,children:[(0,$.jsx)(_e,{...a,id:u,"aria-describedby":p}),(0,$.jsx)(G,{...o,htmlFor:u,className:`aje-checkbox__label`,$rtl:l===`rtl`,children:m.children}),(t||n)&&(0,$.jsxs)(ge,{$prefix:`radio`,$rtl:l===`rtl`,children:[t&&(0,$.jsx)(k,{id:d,children:t}),n&&(0,$.jsx)(j,{id:f,isInvalid:!0,children:n})]})]})}var Q,$;function Te(){return(Te=e((()=>{Q=i(),R(),E(),u(),he(),H(),J(),A(),O(),S(),$=a();try{Z.displayName=`Radio`,Z.__docgenInfo={description:"Radio Elements, must be a descendant of a `<RadioGroup>`",displayName:`Radio`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Inputs/RadioGroup/Radio.component.tsx`,methods:[],props:{message:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`}],description:`For additional information (ex. date format mm/dd/yy)`,name:`message`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`},required:!1,tags:{},type:{name:`ReactNode`}},error:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`}],description:`Error message for the field`,name:`error`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderClassName<RadioRenderProps>`}},style:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`style`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderStyle<RadioRenderProps>`}}},tags:{}}}catch{}})))()}export{we as i,Te as n,Y as r,Z as t};