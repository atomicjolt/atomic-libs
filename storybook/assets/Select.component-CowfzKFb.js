import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{M as n,N as r,kt as i,lt as a}from"./iframe-sb4HCJml.js";import{n as o,r as s}from"./useRenderProps-Bf7eB0ye.js";import{n as c,t as l}from"./mixins-BtuNUNEi.js";import{n as u,r as d}from"./Loading.context-DKO25Ttv.js";import{n as f,t as p}from"./Label.component-DqJSzjok.js";import{n as m,t as h}from"./Message.component-DxVQf5C5.js";import{n as g,t as _}from"./ErrorMessage.component-BEfn1V8s.js";import{n as v,t as y}from"./SkeletonLoader.component-COjWbt3h.js";import{r as b,t as x}from"./util-CBlVdlbo.js";var S,C,w;function T(){return(T=e((()=>{r(),l(),v(),S=n.div`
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
`,C=n.select`
  ${c.Regular}
  --input-width-sm: 120px;
  --input-width-md: 240px;
  --input-width-lg: 360px;

  ${c.Border(`input`)}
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
`,w=n(y)`
  ${c.SizingX}
  display: block;
  max-width: 100%;
  height: var(--input-height, 40px);
`})))()}var E,D,O;function k(){return(k=e((()=>{E=t(i(),1),x(),T(),u(),g(),f(),m(),o(),D=a(),O=E.forwardRef((e,t)=>{let[n,r,i]=b(`select`,[`select`,`message`,`error`]),{children:a,onChange:o,size:c=`medium`,label:l,error:u,message:f,isDisabled:m=!1,isRequired:g=!1,isInvalid:v=!1,className:y,id:x=n,isLoading:T,loadingLabel:E,...O}=e,{isLoading:k,loadingLabel:A}=d(e),j=s({componentClassName:`aje-input__select`,...e,selectors:{"data-disabled":m,"data-required":g,"data-invalid":v}});return(0,D.jsxs)(`div`,{...j,children:[l&&(0,D.jsx)(p,{htmlFor:x,children:l}),f&&(0,D.jsx)(h,{id:r,children:f}),k?(0,D.jsx)(w,{className:`is-${c}`,title:A,children:(0,D.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`var(--input-border-radius)`,ry:`var(--input-border-radius)`})}):(0,D.jsx)(S,{children:(0,D.jsx)(C,{id:x,disabled:m,required:g,"aria-invalid":v||void 0,"aria-describedby":v&&u?i:r,onChange:e=>o?.(e.target.value),ref:t,...O,children:j.children})}),v&&u&&(0,D.jsx)(_,{id:i,isInvalid:!0,children:u})]})});try{O.displayName=`Select`,O.__docgenInfo={description:"Select Component. Simple wrapper around native `<select>`",displayName:`Select`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Dropdowns/Select/Select.component.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`}],description:`Add classes to the root element of the component.
Refer to this for possible values: https://github.com/JedWatson/classnames#readme`,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`},required:!1,tags:{},type:{name:`Argument | Argument[]`}},id:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`DomProps`}],description:`Unique id for the component`,name:`id`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`DomProps`},required:!1,tags:{},type:{name:`string`}},onChange:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Dropdowns/Select/Select.component.tsx`,name:`SelectProps`}],description:`Called with the newly selected option's value when the selection changes`,name:`onChange`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Dropdowns/Select/Select.component.tsx`,name:`SelectProps`},required:!1,tags:{},type:{name:`((value: SelectValue) => void)`}},label:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpTextProps`}],description:`A visible label for the field. Labels are always Sentence case.
If you do not provide a label, you should provide an aria-label or aria-labelledby attribute.`,name:`label`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpTextProps`},required:!1,tags:{},type:{name:`ReactNode`}},isDisabled:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:`Field cannot be interacted with, should be de-emphasized in the UI`,name:`isDisabled`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-disabled]`},type:{name:`boolean`}},isRequired:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:`Field must be interacted with. Should be indicated in the UI`,name:`isRequired`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-required]`},type:{name:`boolean`}},isInvalid:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:"Field has an error. Should be made to look like an error.\nControls whether the value of `error` is displayed",name:`isInvalid`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-invalid]`},type:{name:`boolean`}},name:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldDomProps`}],description:`Name of the Field`,name:`name`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldDomProps`},required:!1,tags:{},type:{name:`string`}},size:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`}],description:`Size of the component`,name:`size`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`},required:!1,tags:{},type:{name:`enum`,raw:`ExtendedSize`,value:[{value:`"auto"`},{value:`"medium"`},{value:`"small"`},{value:`"large"`},{value:`"full"`}]}},message:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`}],description:`For additional information (ex. date format mm/dd/yy)`,name:`message`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`},required:!1,tags:{},type:{name:`ReactNode`}},error:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`}],description:`Error message for the field`,name:`error`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`},required:!1,tags:{},type:{name:`ReactNode`}},isLoading:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`TypeLiteral`}],description:`When loading is true, the content will be replaced with a spinner.
When it is false, the content will be shown normally`,name:`isLoading`,required:!1,tags:{},type:{name:`boolean`}},loadingLabel:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`TypeLiteral`}],description:`aria accessibility label to inform screen-readers that it is loading`,name:`loadingLabel`,required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}export{k as n,O as t};