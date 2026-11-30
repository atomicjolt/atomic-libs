import{g as s,Y as c,R as y,j as a}from"./iframe-BmxXzLjA.js";import{c as w}from"./index-SUrrfnhQ.js";import{$ as S,a as x}from"./useToggle-DlCKqRVy.js";import{$ as P}from"./VisuallyHidden-D2XIvKrz.js";import{m as v}from"./mixins-Barr6aQo.js";import{S as $}from"./SkeletonLoader.component-Bvx70x6W.js";import{u as N}from"./useForwardedRef-OO917c1V.js";import{a as T}from"./util-CZWQ6QbE.js";import{u as z}from"./useFocusRing-Dxz801rF.js";import{u as F,f as q}from"./useRenderProps-DfXVZoG_.js";import{u as j}from"./Loading.context-XOQ_jTL5.js";function L(e,d,i){let{labelProps:r,inputProps:l,isSelected:n,isPressed:t,isDisabled:m,isReadOnly:g}=S(e,d,i);return{labelProps:r,inputProps:{...l,role:"switch",checked:n},isSelected:n,isPressed:t,isDisabled:m,isReadOnly:g}}const R=s($)`
  width: calc(var(--toggle-size) * 1.666);
  height: var(--toggle-size);
  display: inline-block;
`,I=c`
  0% {
    transform: translateX(0) scale(1, 1);
  }
  50% {
    transform: translateX(calc(var(--toggle-travel) / 2)) scale(1.25, 0.8);
  }
  100% {
    transform: translateX(var(--toggle-travel)) scale(1, 1);
  }
`,V=c`
  0% {
    transform: translateX(var(--toggle-travel)) scale(1, 1);
  }
  50% {
    transform: translateX(calc(var(--toggle-travel) / 2)) scale(1.25, 0.8);
  }
  100% {
    transform: translateX(0) scale(1, 1);
  }
`,_=c`
  0% {
    content: "\\e5cd";
  }
  50% {
    content: "\\e15b";
  }
  100% {
    content: "\\e5ca";
  }
`,D=c`
  0% {
    content: "\e5ca";
  }
  50% {
    content: "\\e15b";
  }
  100% {
    content: "\\e5cd";
  }
`,o=s.div`
  ${v.FocusVisible(2)}
  position: relative;
  width: calc(var(--toggle-size) * 1.666);
  height: var(--toggle-size);
  border-radius: calc(var(--toggle-size) / 2);
  background-color: var(--toggle-unchecked);
  transition: background-color 200ms linear;
  overflow: hidden;
`,X=s.span`
  ${v.Bold}
  display: inline-flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  position: relative;
  font-size: 1.3rem;
  line-height: 1.5;
  color: var(--text-clr);

  &.is-checked ${o} {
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

  &.check-animation ${o} {
    background-color: var(--toggle-checked);
    i {
      animation: ${I} 200ms linear forwards;
      border-color: var(--toggle-checked);

      &::before {
        animation: ${_} 200ms linear forwards;
        color: var(--toggle-checked);
      }
    }
  }

  &.uncheck-animation ${o} {
    background-color: var(--toggle-unchecked);
    i {
      animation: ${V} 200ms linear forwards;
      border-color: var(--toggle-unchecked);

      &::before {
        animation: ${D} 200ms linear forwards;
        color: var(--text-clr-secondary);
      }
    }
  }
`,A=s.label`
  &[data-invalid] ${o} {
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
`,C=s.i`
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
`,b=y.forwardRef((e,d)=>{const i=x(e),r=N(d),{inputProps:l,labelProps:n,isSelected:t}=L(e,i,r),{focusProps:m,isFocusVisible:g}=z(),p=T(i.isSelected),{childrenPosition:u="left"}=e,{isLoading:f,loadingLabel:k}=j(e),h=F({componentClassName:"aje-toggle-switch",...e,selectors:{...q(e),"data-loading":f}});return a.jsx(A,{...h,children:a.jsxs(X,{...n,className:w("aje-toggle-switch__label",{"check-animation":t&&p,"uncheck-animation":!t&&p,"is-checked":t&&!p}),children:[a.jsx(P,{children:a.jsx("input",{...l,...m,ref:r,disabled:f||l.disabled})}),u==="left"&&h.children,f?a.jsx(R,{title:k,children:a.jsx("rect",{x:"0",y:"0",width:"100%",height:"100%",rx:"calc(var(--toggle-size) / 2)",ry:"calc(var(--toggle-size) / 2)"})}):a.jsx(o,{"data-focus-visible":g,children:a.jsx(C,{})}),u==="right"&&h.children]})})});try{b.displayName="ToggleSwitch",b.__docgenInfo={description:"A Toggle Switch is similar to a checkbox, but represents on/off values as opposed to selection.",displayName:"ToggleSwitch",filePath:"/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Inputs/ToggleSwitch/ToggleSwitch.component.tsx",methods:[],props:{childrenPosition:{defaultValue:{value:'"left"'},declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/components/Inputs/ToggleSwitch/ToggleSwitch.component.tsx",name:"ToggleSwitchProps"}],description:"The position of the children relative to the switch",name:"childrenPosition",parent:{fileName:"atomic-libs/packages/atomic-elements/src/components/Inputs/ToggleSwitch/ToggleSwitch.component.tsx",name:"ToggleSwitchProps"},required:!1,tags:{default:'"left"'},type:{name:"enum",raw:'"right" | "left"',value:[{value:'"right"'},{value:'"left"'}]}},name:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldDomProps"}],description:"Name of the Field",name:"name",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldDomProps"},required:!1,tags:{},type:{name:"string"}},id:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"DomProps"}],description:"Unique id for the component",name:"id",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"DomProps"},required:!1,tags:{},type:{name:"string"}},className:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"PresentationProps"}],description:`Add classes to the root element of the component.
Refer to this for possible values: https://github.com/JedWatson/classnames#readme`,name:"className",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"PresentationProps"},required:!1,tags:{},type:{name:"Argument | Argument[]"}},isDisabled:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"}],description:"Field cannot be interacted with, should be de-emphasized in the UI",name:"isDisabled",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"},required:!1,tags:{selector:"[data-disabled]"},type:{name:"boolean"}},isInvalid:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"}],description:"Field has an error. Should be made to look like an error.\nControls whether the value of `error` is displayed",name:"isInvalid",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"},required:!1,tags:{selector:"[data-invalid]"},type:{name:"boolean"}},isLoading:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"TypeLiteral"}],description:`When loading is true, the content will be replaced with a spinner.
When it is false, the content will be shown normally`,name:"isLoading",required:!1,tags:{},type:{name:"boolean"}},loadingLabel:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"TypeLiteral"}],description:"aria accessibility label to inform screen-readers that it is loading",name:"loadingLabel",required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{b as T};
