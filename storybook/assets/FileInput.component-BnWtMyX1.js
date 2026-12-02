import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{M as n,N as r,kt as i,lt as a}from"./iframe-sb4HCJml.js";import{c as o,i as s,l as c,r as l}from"./useObjectRef-CPg0FDX0.js";import{n as u,r as d}from"./useRenderProps-Bf7eB0ye.js";import{n as f,t as p}from"./mixins-BtuNUNEi.js";import{n as m,t as h}from"./useFocusRing-CEvYi1ZE.js";import{n as g,t as _}from"./useButton-C_eK2Smo.js";import{n as v,r as y}from"./Loading.context-DKO25Ttv.js";import{n as b,t as x}from"./Message.component-DxVQf5C5.js";import{n as S,t as C}from"./ErrorMessage.component-BEfn1V8s.js";import{n as w,t as T}from"./SkeletonLoader.component-COjWbt3h.js";import{n as E,t as D}from"./FileTrigger.component-D19AVGdy.js";import{n as O,t as k}from"./DropZone.component-BNggleWX.js";var A,j,M,N,P;function F(){return(F=e((()=>{r(),p(),w(),A=n(T)`
  width: 287px;
  max-width: 100%;
  height: 38px;
  display: inline-block;
`,j=n.span`
  flex: 0 1 200px;
  min-width: 0;
  min-height: 38px;
  display: inline-block;
  padding: 11px 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
`,M=n.strong`
  ${f.Bold}
  background-color: var(--background-clr-subtle);
  color: var(--text-clr-secondary);
  min-height: 38px;
  padding: 8px 16px;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  border-left: 1px solid var(--file-input-border-clr);
`,N=n.button`
  ${f.Regular}
  ${f.FocusVisible(2)}
  text-align: left;
  background-color: var(--background-clr);
  padding: 0;
  font-size: 1.6rem;
  line-height: 1;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
  display: inline-flex;
  max-width: 100%;
  align-items: center;
  overflow: hidden;
  border: 1px solid var(--file-input-border-clr);
  border-radius: 5px;
  overflow: hidden;
  background-color: none;
  padding: 0;
  color: var(--text-clr);

  &:hover {
    ${M} {
      color: var(--text-clr);
      background-color: var(--background-clr-subtle-hover);
    }
  }
`,P=n.div`
  --file-input-border-clr: var(--input-border-clr);
  max-width: 100%;

  &[data-disabled] {
    ${N} {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }
`})))()}function I(e){let{file:t,label:n,placeholder:r,isRequired:i,isDisabled:a,...o}=e,s=(0,L.useRef)(null),{buttonProps:c}=_({isDisabled:a,...o},s),{focusProps:u}=m();return(0,R.jsxs)(N,{...l(c,u),children:[(0,R.jsx)(j,{children:t?t.name:r}),(0,R.jsxs)(M,{children:[n,i&&(0,R.jsx)(`span`,{"aria-hidden":`true`,children:` *`})]})]})}var L,R,z;function B(){return(B=e((()=>{L=t(i(),1),g(),s(),c(),u(),F(),S(),b(),E(),h(),O(),v(),R=a(),z=L.forwardRef(function(e,t){let n=o(e.id),r=o(),i=o(),{file:a,onChange:s,label:c,error:l,message:u,isDisabled:f=!1,isRequired:p=!1,isInvalid:m=!1,className:h,placeholder:g=`No file selected`,size:_=`medium`,id:v=n,acceptedFileTypes:b,name:S,isLoading:w,loadingLabel:T,"aria-label":E,"aria-labelledby":O,"aria-describedby":j,"aria-details":M,...N}=e,F=[j,u?i:void 0,m&&l?r:void 0].filter(Boolean).join(` `)||void 0,{isLoading:L,loadingLabel:z}=y(e),B=d({componentClassName:`aje-input__file`,className:h,size:_,selectors:{"data-invalid":m,"data-disabled":f,"data-required":p}});return L?(0,R.jsx)(P,{...B,children:(0,R.jsx)(A,{title:z,children:(0,R.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`5`,ry:`5`})})}):(0,R.jsx)(P,{...B,...N,children:(0,R.jsx)(k,{onDrop:e=>{let t=e.items.filter(e=>e.kind===`file`);t.length>0&&t[0].getFile().then(e=>s?.(e))},children:(0,R.jsxs)(D,{ref:t,id:v,acceptedFileTypes:b,onSelect:e=>s?.(e[0]||null),name:S,children:[(0,R.jsx)(I,{file:a,label:c,placeholder:g,isRequired:p,isDisabled:f,"aria-label":E,"aria-labelledby":O,"aria-describedby":F,"aria-details":M}),u&&(0,R.jsx)(x,{id:i,children:u}),m&&l&&(0,R.jsx)(C,{id:r,isInvalid:!0,children:l})]})})})});try{z.displayName=`FileInput`,z.__docgenInfo={description:`FileInput component. Used to select singular files

Check out [FileTrigger](?path=/docs/elements-actions-filetrigger--overview) for a more general file selection component`,displayName:`FileInput`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx`,methods:[],props:{file:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx`,name:`FileInputProps`}],description:`The currently selected file (controlled)`,name:`file`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx`,name:`FileInputProps`},required:!1,tags:{},type:{name:`File | null`}},onChange:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx`,name:`FileInputProps`}],description:`Called with the selected or dropped file, or null`,name:`onChange`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx`,name:`FileInputProps`},required:!1,tags:{},type:{name:`((f: File | null) => void)`}},placeholder:{defaultValue:{value:`"No file selected"`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx`,name:`FileInputProps`}],description:`Text shown when no file is selected`,name:`placeholder`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx`,name:`FileInputProps`},required:!1,tags:{default:`"No file selected"`},type:{name:`string`}},acceptedFileTypes:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx`,name:`FileInputProps`}],description:`Array of accepted file types

[MDN Docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/accept)`,name:`acceptedFileTypes`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx`,name:`FileInputProps`},required:!1,tags:{},type:{name:`string[]`}},className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`}],description:`Add classes to the root element of the component.
Refer to this for possible values: https://github.com/JedWatson/classnames#readme`,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`},required:!1,tags:{},type:{name:`Argument | Argument[]`}},id:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`DomProps`}],description:`Unique id for the component`,name:`id`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`DomProps`},required:!1,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpTextProps`}],description:`A visible label for the field. Labels are always Sentence case.
If you do not provide a label, you should provide an aria-label or aria-labelledby attribute.`,name:`label`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpTextProps`},required:!1,tags:{},type:{name:`ReactNode`}},isDisabled:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:`Field cannot be interacted with, should be de-emphasized in the UI`,name:`isDisabled`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-disabled]`},type:{name:`boolean`}},isRequired:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:`Field must be interacted with. Should be indicated in the UI`,name:`isRequired`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-required]`},type:{name:`boolean`}},isInvalid:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:"Field has an error. Should be made to look like an error.\nControls whether the value of `error` is displayed",name:`isInvalid`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-invalid]`},type:{name:`boolean`}},name:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldDomProps`}],description:`Name of the Field`,name:`name`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldDomProps`},required:!1,tags:{},type:{name:`string`}},size:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`}],description:`Size of the component`,name:`size`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`},required:!1,tags:{},type:{name:`enum`,raw:`ExtendedSize`,value:[{value:`"auto"`},{value:`"medium"`},{value:`"small"`},{value:`"large"`},{value:`"full"`}]}},message:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`}],description:`For additional information (ex. date format mm/dd/yy)`,name:`message`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`},required:!1,tags:{},type:{name:`ReactNode`}},error:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`}],description:`Error message for the field`,name:`error`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`},required:!1,tags:{},type:{name:`ReactNode`}},isLoading:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`TypeLiteral`}],description:`When loading is true, the content will be replaced with a spinner.
When it is false, the content will be shown normally`,name:`isLoading`,required:!1,tags:{},type:{name:`boolean`}},loadingLabel:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`TypeLiteral`}],description:`aria accessibility label to inform screen-readers that it is loading`,name:`loadingLabel`,required:!1,tags:{},type:{name:`string`}},"aria-label":{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`AriaLabelProps`}],description:``,name:`aria-label`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`AriaLabelProps`},required:!1,tags:{},type:{name:`string`}},"aria-labelledby":{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`AriaLabelProps`}],description:``,name:`aria-labelledby`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`AriaLabelProps`},required:!1,tags:{},type:{name:`string`}},"aria-describedby":{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`AriaLabelProps`}],description:``,name:`aria-describedby`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`AriaLabelProps`},required:!1,tags:{},type:{name:`string`}},"aria-details":{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`AriaLabelProps`}],description:``,name:`aria-details`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`AriaLabelProps`},required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}export{B as n,z as t};