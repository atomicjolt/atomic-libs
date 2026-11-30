import{g as o,R as S,j as e}from"./iframe-BmxXzLjA.js";import{u as P}from"./util-CZWQ6QbE.js";import{m as l}from"./mixins-Barr6aQo.js";import{S as w}from"./SkeletonLoader.component-Bvx70x6W.js";import{u as q}from"./useRenderProps-DfXVZoG_.js";import{u as L}from"./Loading.context-XOQ_jTL5.js";import{L as F}from"./Label.component-Dzhie5dO.js";import{M as V}from"./Message.component-C2UYzW3H.js";import{E as I}from"./ErrorMessage.component-BdX3QZl9.js";const R=o.div`
  position: relative;
  display: inline-block;

  &::after {
    content: "\\E5C5";
    font-family: "Material Icons";
    position: absolute;
    right: 8px;
    bottom: 8px;
    font-size: 2.4rem;
    line-height: 1;
    color: var(--icon-clr-secondary);
    pointer-events: none;
  }
`,_=o.select`
  ${l.Regular}
  --input-width-sm: 120px;
  --input-width-md: 240px;
  --input-width-lg: 360px;

  ${l.Border("input")}
  background-color: var(--background-clr);
  min-height: 40px;
  width: 100%;
  padding: 10px 40px 10px 12px;
  font-size: 1.6rem;
  line-height: 1;
  color: var(--text-clr);
  -webkit-appearance: none;
  -moz-appearance: none;
  &::-ms-expand {
    display: none;
  }

  &:focus {
    border-color: var(--border-clr-focus);
    outline: var(--input-outline);
  }
`,j=o(w)`
  ${l.SizingX}
  display: block;
  max-width: 100%;
  height: var(--input-height, 40px);
`,g=S.forwardRef((a,b)=>{const[h,n,r]=P("select",["select","message","error"]),{children:z,onChange:t,size:y="medium",label:m,error:i,message:c,isDisabled:d=!1,isRequired:p=!1,isInvalid:s=!1,className:D,id:u=h,isLoading:M,loadingLabel:C,...v}=a,{isLoading:x,loadingLabel:N}=L(a),f=q({componentClassName:"aje-input__select",...a,selectors:{"data-disabled":d,"data-required":p,"data-invalid":s}});return e.jsxs("div",{...f,children:[m&&e.jsx(F,{htmlFor:u,children:m}),c&&e.jsx(V,{id:n,children:c}),x?e.jsx(j,{className:`is-${y}`,title:N,children:e.jsx("rect",{x:"0",y:"0",width:"100%",height:"100%",rx:"var(--input-border-radius)",ry:"var(--input-border-radius)"})}):e.jsx(R,{children:e.jsx(_,{id:u,disabled:d,required:p,"aria-invalid":s||void 0,"aria-describedby":s&&i?r:n,onChange:k=>t==null?void 0:t(k.target.value),ref:b,...v,children:f.children})}),s&&i&&e.jsx(I,{id:r,isInvalid:!0,children:i})]})});try{g.displayName="Select",g.__docgenInfo={description:"Select Component. Simple wrapper around native `<select>`",displayName:"Select",filePath:"/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Dropdowns/Select/Select.component.tsx",methods:[],props:{isDisabled:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"}],description:"Field cannot be interacted with, should be de-emphasized in the UI",name:"isDisabled",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"},required:!1,tags:{selector:"[data-disabled]"},type:{name:"boolean"}},id:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"DomProps"}],description:"Unique id for the component",name:"id",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"DomProps"},required:!1,tags:{},type:{name:"string"}},error:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"}],description:"Error message for the field",name:"error",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"},required:!1,tags:{},type:{name:"ReactNode"}},size:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"PresentationProps"}],description:"Size of the component",name:"size",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"PresentationProps"},required:!1,tags:{},type:{name:"enum",raw:"ExtendedSize",value:[{value:'"small"'},{value:'"medium"'},{value:'"large"'},{value:'"auto"'},{value:'"full"'}]}},isLoading:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"TypeLiteral"}],description:`When loading is true, the content will be replaced with a spinner.
When it is false, the content will be shown normally`,name:"isLoading",required:!1,tags:{},type:{name:"boolean"}},loadingLabel:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"TypeLiteral"}],description:"aria accessibility label to inform screen-readers that it is loading",name:"loadingLabel",required:!1,tags:{},type:{name:"string"}},className:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"PresentationProps"}],description:`Add classes to the root element of the component.
Refer to this for possible values: https://github.com/JedWatson/classnames#readme`,name:"className",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"PresentationProps"},required:!1,tags:{},type:{name:"Argument | Argument[]"}},label:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpTextProps"}],description:`A visible label for the field. Labels are always Sentence case.
If you do not provide a label, you should provide an aria-label or aria-labelledby attribute.`,name:"label",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpTextProps"},required:!1,tags:{},type:{name:"ReactNode"}},onChange:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/components/Dropdowns/Select/Select.component.tsx",name:"SelectProps"}],description:"Called with the newly selected option's value when the selection changes",name:"onChange",parent:{fileName:"atomic-libs/packages/atomic-elements/src/components/Dropdowns/Select/Select.component.tsx",name:"SelectProps"},required:!1,tags:{},type:{name:"((value: SelectValue) => void)"}},isRequired:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"}],description:"Field must be interacted with. Should be indicated in the UI",name:"isRequired",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"},required:!1,tags:{selector:"[data-required]"},type:{name:"boolean"}},isInvalid:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"}],description:"Field has an error. Should be made to look like an error.\nControls whether the value of `error` is displayed",name:"isInvalid",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"},required:!1,tags:{selector:"[data-invalid]"},type:{name:"boolean"}},name:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldDomProps"}],description:"Name of the Field",name:"name",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldDomProps"},required:!1,tags:{},type:{name:"string"}},message:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"}],description:"For additional information (ex. date format mm/dd/yy)",name:"message",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"},required:!1,tags:{},type:{name:"ReactNode"}}},tags:{}}}catch{}export{g as S};
