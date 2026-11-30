import{r as S,$ as A,R as U,g as P,j as l}from"./iframe-BmxXzLjA.js";import{$ as x,e as N}from"./useObjectRef-CQGBXimw.js";import{$ as O}from"./filterDOMProps-CeZl_uWj.js";import{$ as K}from"./FocusScope-DUK3F2RS.js";import{$ as J}from"./useFocusWithin-RYnZiRt7.js";import{$ as Q}from"./useField-DR_Z6emy.js";import{$ as T}from"./context-BYfezJFk.js";import{u as B}from"./useRenderProps-DfXVZoG_.js";import{R as X}from"./RequiredMarker-BikYfL0u.js";import{$ as Y}from"./useFormValidationState-CND9Q5h4.js";import{u as Z}from"./Loading.context-XOQ_jTL5.js";import{L}from"./Label.component-Dzhie5dO.js";import{M as E}from"./Message.component-C2UYzW3H.js";import{E as H}from"./ErrorMessage.component-BdX3QZl9.js";import{$ as ee}from"./useFormReset-DmGtoM70.js";import{$ as j}from"./usePress-C4OWLSpL.js";import{$ as ae}from"./useFocusable-Dk29lQ-w.js";import{$ as se}from"./useFormValidation-ExLGNcQ_.js";import{H as ie,T as te}from"./Inputs.styles-DDzFOODA.js";import{m as _}from"./mixins-Barr6aQo.js";import{d as F}from"./utils-DqmNl-Il.js";import{S as re}from"./SkeletonLoader.component-Bvx70x6W.js";let le=Math.round(Math.random()*1e10),oe=0;function ne(e){let a=S.useMemo(()=>e.name||`radio-group-${le}-${++oe}`,[e.name]);var i;let[r,s]=A(e.value,(i=e.defaultValue)!==null&&i!==void 0?i:null,e.onChange),[n,d]=S.useState(null),t=Y({...e,value:r}),c=m=>{!e.isReadOnly&&!e.isDisabled&&(s(m),t.commitValidation())},u=t.displayValidation.isInvalid;return{...t,name:a,selectedValue:r,setSelectedValue:c,lastFocusedValue:n,setLastFocusedValue:d,isDisabled:e.isDisabled||!1,isReadOnly:e.isReadOnly||!1,isRequired:e.isRequired||!1,validationState:e.validationState||(u?"invalid":null),isInvalid:u}}const W=new WeakMap;function de(e,a,i){let{value:r,children:s,"aria-label":n,"aria-labelledby":d}=e;const t=e.isDisabled||a.isDisabled;let c=s!=null,u=n!=null||d!=null;!c&&!u&&console.warn("If you do not provide children, you must specify an aria-label for accessibility");let m=a.selectedValue===r,f=y=>{y.stopPropagation(),a.setSelectedValue(r)},{pressProps:v,isPressed:g}=j({isDisabled:t}),{pressProps:R,isPressed:k}=j({isDisabled:t,onPress(){var y;a.setSelectedValue(r),(y=i.current)===null||y===void 0||y.focus()}}),{focusableProps:V}=ae(x(e,{onFocus:()=>a.setLastFocusedValue(r)}),i),w=x(v,V),q=O(e,{labelable:!0}),$=-1;a.selectedValue!=null?a.selectedValue===r&&($=0):(a.lastFocusedValue===r||a.lastFocusedValue==null)&&($=0),t&&($=void 0);let{name:b,descriptionId:o,errorMessageId:h,validationBehavior:p}=W.get(a);return ee(i,a.selectedValue,a.setSelectedValue),se({validationBehavior:p},a,i),{labelProps:x(R,{onClick:y=>y.preventDefault()}),inputProps:x(q,{...w,type:"radio",name:b,tabIndex:$,disabled:t,required:a.isRequired&&p==="native",checked:m,value:r,onChange:f,"aria-describedby":[e["aria-describedby"],a.isInvalid?h:null,o].filter(Boolean).join(" ")||void 0}),isDisabled:t,isSelected:m,isPressed:g||k}}function ce(e,a){let{name:i,isReadOnly:r,isRequired:s,isDisabled:n,orientation:d="vertical",validationBehavior:t="aria"}=e,{direction:c}=T(),{isInvalid:u,validationErrors:m,validationDetails:f}=a.displayValidation,{labelProps:v,fieldProps:g,descriptionProps:R,errorMessageProps:k}=Q({...e,labelElementType:"span",isInvalid:a.isInvalid,errorMessage:e.errorMessage||m}),V=O(e,{labelable:!0}),{focusWithinProps:w}=J({onBlurWithin(b){var o;(o=e.onBlur)===null||o===void 0||o.call(e,b),a.selectedValue||a.setLastFocusedValue(null)},onFocusWithin:e.onFocus,onFocusWithinChange:e.onFocusChange}),q=b=>{let o;switch(b.key){case"ArrowRight":c==="rtl"&&d!=="vertical"?o="prev":o="next";break;case"ArrowLeft":c==="rtl"&&d!=="vertical"?o="next":o="prev";break;case"ArrowDown":o="next";break;case"ArrowUp":o="prev";break;default:return}b.preventDefault();let h=K(b.currentTarget,{from:b.target}),p;o==="next"?(p=h.nextNode(),p||(h.currentNode=b.currentTarget,p=h.firstChild())):(p=h.previousNode(),p||(h.currentNode=b.currentTarget,p=h.lastChild())),p&&(p.focus(),a.setSelectedValue(p.value))},$=N(i);return W.set(a,{name:$,descriptionId:R.id,errorMessageId:k.id,validationBehavior:t}),{radioGroupProps:x(V,{role:"radiogroup",onKeyDown:q,"aria-invalid":a.isInvalid||void 0,"aria-errormessage":e["aria-errormessage"],"aria-readonly":r||void 0,"aria-required":s||void 0,"aria-disabled":n||void 0,"aria-orientation":d,...g,...w}),labelProps:v,descriptionProps:R,errorMessageProps:k,isInvalid:u,validationErrors:m,validationDetails:f}}const z=U.createContext(null),me=P.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,pe=P(re)`
  width: 160px;
  height: var(--radio-label-height);
  display: block;
`,I=P.label`
  ${_.Regular}
  display: inline-block;
  cursor: pointer;
  position: relative;
  line-height: 1.5;

  font-size: var(--radio-label-font-size);
  color: var(--radio-text-clr);
  min-height: var(--radio-label-height);

  ${F({ltr:"padding-left: calc(var(--radio-size) + var(--radio-label-spacing));",rtl:"padding-right: calc(var(--radio-size) + var(--radio-label-spacing));"})}

  /* :before contains the box in the "radio" */
  &:before {
    content: "";
    position: absolute;
    top: 2px;
    width: var(--radio-size);
    height: var(--radio-size);
    box-sizing: border-box;
    background-color: var(--radio-bg-clr);
    ${_.Border("radio")}
    ${F({ltr:"left: 2px",rtl:"right: 2px"})}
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
    ${F({ltr:"left: 7px",rtl:"right: 7px"})};
  }
`,D=P.div`
  ${_.ToggleInputLike(I)}

  &[data-selected] .aje-checkbox__label {
    &:before {
      border-color: var(--radio-checked);
    }
    &:after {
      display: block;
      background-color: var(--radio-checked);
    }
  }

  &[data-disabled] ${I}:after, &[data-disabled] ${I} {
    cursor: auto;
    opacity: 0.5;
  }
`,M=P.fieldset`
  padding: 0;
  border: none;

  &[data-disabled] {
    opacity: 0.5;
  }

  ${D} + ${D} {
    margin-top: 12px;
  }
`,ue=3;function C(e){const{label:a,message:i,error:r}=e,s=ne(e),{radioGroupProps:n,labelProps:d,descriptionProps:t,errorMessageProps:c}=ce(e,s),{isLoading:u,loadingLabel:m}=Z(e),f=B({componentClassName:"aje-radio-group",...e,values:{isDisabled:s.isDisabled,isInvalid:s.isInvalid,isReadOnly:s.isReadOnly,isRequired:s.isRequired},selectors:{"data-disabled":s.isDisabled,"data-invalid":s.isInvalid,"data-readonly":s.isReadOnly,"data-required":s.isRequired}});return u?l.jsxs(M,{...n,...f,name:e.name,children:[l.jsx(L,{as:"legend",...d,children:a}),l.jsx(me,{children:Array.from({length:ue}).map((v,g)=>l.jsx(pe,{title:g===0?m:void 0,children:l.jsx("rect",{x:"0",y:"0",width:"100%",height:"100%",rx:"4",ry:"4"})},g))})]}):l.jsxs(M,{...n,...f,name:e.name,children:[l.jsxs(L,{as:"legend",...d,children:[a,s.isRequired&&l.jsx(X,{}),i&&l.jsx(E,{...t,children:i}),r&&s.isInvalid&&l.jsx(H,{...c,isInvalid:!0,children:r})]}),l.jsx(z.Provider,{value:s,children:f.children})]})}try{C.displayName="RadioGroup",C.__docgenInfo={description:`
Radio groups should be used for a choice selection of 3-5 options. There may be a few cases where you can use
these for more than 5, but it isn't common.

- For 2 choices, use a [CheckBox](/docs/inputs-choose-state-checkbox--overview) or [ToggleSwitch](/docs/inputs-choose-state-toggleswitch--overview) instead.
- For more than 5 options, use a [Select](/docs/dropdowns-selection-select--overview) or [CustomSelect](/docs/dropdowns-selection-customselect--overview).`,displayName:"RadioGroup",filePath:"/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Inputs/RadioGroup/RadioGroup.component.tsx",methods:[],props:{name:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/components/Inputs/RadioGroup/RadioGroup.component.tsx",name:"RadioGroupProps"}],description:"Name of the radio inputs, submitted with form data",name:"name",parent:{fileName:"atomic-libs/packages/atomic-elements/src/components/Inputs/RadioGroup/RadioGroup.component.tsx",name:"RadioGroupProps"},required:!1,tags:{},type:{name:"string"}},label:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpTextProps"}],description:`A visible label for the field. Labels are always Sentence case.
If you do not provide a label, you should provide an aria-label or aria-labelledby attribute.`,name:"label",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpTextProps"},required:!1,tags:{},type:{name:"ReactNode"}},message:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"}],description:"For additional information (ex. date format mm/dd/yy)",name:"message",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"},required:!1,tags:{},type:{name:"ReactNode"}},error:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"}],description:"Error message for the field",name:"error",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"},required:!1,tags:{},type:{name:"ReactNode"}},isDisabled:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"}],description:"Field cannot be interacted with, should be de-emphasized in the UI",name:"isDisabled",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"},required:!1,tags:{selector:"[data-disabled]"},type:{name:"boolean"}},isReadOnly:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"}],description:"Field cannot be modified. Should be made to not look like a editable field",name:"isReadOnly",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"},required:!1,tags:{selector:"[data-readonly]"},type:{name:"boolean"}},isRequired:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"}],description:"Field must be interacted with. Should be indicated in the UI",name:"isRequired",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"},required:!1,tags:{selector:"[data-required]"},type:{name:"boolean"}},isInvalid:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"}],description:"Field has an error. Should be made to look like an error.\nControls whether the value of `error` is displayed",name:"isInvalid",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"},required:!1,tags:{selector:"[data-invalid]"},type:{name:"boolean"}},className:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"}],description:"",name:"className",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"},required:!1,tags:{},type:{name:"RenderClassName<FieldStatusProps>"}},style:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"}],description:"",name:"style",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"},required:!1,tags:{},type:{name:"RenderStyle<FieldStatusProps>"}},isLoading:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"TypeLiteral"}],description:`When loading is true, the content will be replaced with a spinner.
When it is false, the content will be shown normally`,name:"isLoading",required:!1,tags:{},type:{name:"boolean"}},loadingLabel:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"TypeLiteral"}],description:"aria accessibility label to inform screen-readers that it is loading",name:"loadingLabel",required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}function G(e){const{message:a,error:i}=e,r=S.useRef(null),s=S.useContext(z);if(!s)throw new Error("Radio components must be rendered within a RadioGroup");const{inputProps:n,labelProps:d,...t}=de({...e,children:!0},s,r),{direction:c}=T(),u=N(n.id),m=N(),f=N(),v=[n["aria-describedby"],a?m:void 0,i?f:void 0].filter(Boolean).join(" ")||void 0,g=B({componentClassName:"aje-radio",...e,values:t,selectors:{"data-selected":t.isSelected,"data-disabled":t.isDisabled,"data-pressed":t.isPressed}});return l.jsxs(D,{$rtl:c==="rtl",...g,children:[l.jsx(ie,{...n,id:u,"aria-describedby":v}),l.jsx(I,{...d,htmlFor:u,className:"aje-checkbox__label",$rtl:c==="rtl",children:g.children}),(a||i)&&l.jsxs(te,{$prefix:"radio",$rtl:c==="rtl",children:[a&&l.jsx(E,{id:m,children:a}),i&&l.jsx(H,{id:f,isInvalid:!0,children:i})]})]})}try{G.displayName="Radio",G.__docgenInfo={description:"Radio Elements, must be a descendant of a `<RadioGroup>`",displayName:"Radio",filePath:"/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Inputs/RadioGroup/Radio.component.tsx",methods:[],props:{message:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"}],description:"For additional information (ex. date format mm/dd/yy)",name:"message",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"},required:!1,tags:{},type:{name:"ReactNode"}},error:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"}],description:"Error message for the field",name:"error",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"},required:!1,tags:{},type:{name:"ReactNode"}},className:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"}],description:"",name:"className",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"},required:!1,tags:{},type:{name:"RenderClassName<RadioRenderProps>"}},style:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"}],description:"",name:"style",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"},required:!1,tags:{},type:{name:"RenderStyle<RadioRenderProps>"}}},tags:{}}}catch{}export{G as R,C as a};
