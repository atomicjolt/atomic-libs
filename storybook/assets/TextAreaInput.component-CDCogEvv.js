import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{M as n,N as r,kt as i,lt as a}from"./iframe-sb4HCJml.js";import{t as o}from"./classnames-ByQ139WD.js";import{n as s,t as c}from"./mixins-BtuNUNEi.js";import{n as l,t as u}from"./Label.component-DqJSzjok.js";import{n as d,t as f}from"./Message.component-DxVQf5C5.js";import{n as p,t as m}from"./ErrorMessage.component-BEfn1V8s.js";import{n as h,t as g}from"./TextArea.component-BGYw407X.js";import{n as _,t as v}from"./TextField.component-BM-OV_pO.js";var y;function b(){return(b=e((()=>{r(),c(),_(),y=n(v)`
  ${s.FieldStatus}

  --size-sm-x: 200px;
  --size-md-x: 300px;
  --size-lg-x: 600px;

  --size-sm-y: 100px;
  --size-md-y: 200px;
  --size-lg-y: 300px;

  &.is-small {
    width: var(--size-sm-x);
    min-height: var(--size-sm-y);
    --textara-height: calc(var(--size-sm-y) - 21px);
  }

  &.is-medium {
    width: var(--size-md-x);
    min-height: var(--size-md-y);
    --textarea-height: calc(var(--size-md-y) - 21px);
  }

  &.is-large {
    width: var(--size-lg-x);
    min-height: var(--size-lg-y);
    --textarea-height: calc(var(--size-lg-y) - 21px);
  }

  &.is-full {
    width: var(--size-full-x);
    min-height: var(--size-full-y);
    --textarea-height: calc(var(--size-full-y) - 21px);
  }

  &[data-resize="horizontal"] textarea {
    resize: horizontal;
  }

  &[data-resize="vertical"] textarea {
    resize: vertical;
  }

  &[data-resize="both"] textarea {
    resize: both;
  }
`})))()}var x,S,C,w;function T(){return(T=e((()=>{x=t(i(),1),S=t(o(),1),b(),l(),d(),h(),p(),C=a(),w=x.forwardRef(function(e,t){let{size:n=`medium`,resize:r=`both`,label:i,error:a,message:o,className:s,isDisabled:c,isInvalid:l,isRequired:d,isReadOnly:p,rows:h,cols:_,...v}=e;return(0,C.jsxs)(y,{className:(0,S.default)(`aje-input__textarea`,s),size:n,isDisabled:c,isInvalid:l,isRequired:d,isReadOnly:p,"data-resize":r===`none`?void 0:r,...v,children:[i&&(0,C.jsx)(u,{children:i}),o&&(0,C.jsx)(f,{children:o}),(0,C.jsx)(g,{ref:t,rows:h,cols:_}),(0,C.jsx)(m,{children:a})]})});try{w.displayName=`TextAreaInput`,w.__docgenInfo={description:"Textarea Component. Accepts a `ref`",displayName:`TextAreaInput`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Inputs/TextAreaInput/TextAreaInput.component.tsx`,methods:[],props:{resize:{defaultValue:{value:`"both"`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/TextAreaInput/TextAreaInput.component.tsx`,name:`TextAreaInputProps`}],description:`The user is given the ability to resize the input`,name:`resize`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/TextAreaInput/TextAreaInput.component.tsx`,name:`TextAreaInputProps`},required:!1,tags:{default:`"both"`},type:{name:`enum`,raw:`"none" | "both" | "horizontal" | "vertical"`,value:[{value:`"none"`},{value:`"both"`},{value:`"horizontal"`},{value:`"vertical"`}]}},rows:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/TextAreaInput/TextAreaInput.component.tsx`,name:`TextAreaInputProps`}],description:"Number of visible text lines (the `rows` attribute of the textarea)",name:`rows`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/TextAreaInput/TextAreaInput.component.tsx`,name:`TextAreaInputProps`},required:!1,tags:{},type:{name:`number`}},cols:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/TextAreaInput/TextAreaInput.component.tsx`,name:`TextAreaInputProps`}],description:"Visible width in average character widths (the `cols` attribute of the textarea)",name:`cols`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Inputs/TextAreaInput/TextAreaInput.component.tsx`,name:`TextAreaInputProps`},required:!1,tags:{},type:{name:`number`}},id:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`DomProps`}],description:`Unique id for the component`,name:`id`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`DomProps`},required:!1,tags:{},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`}],description:`Add classes to the root element of the component.
Refer to this for possible values: https://github.com/JedWatson/classnames#readme`,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`},required:!1,tags:{},type:{name:`Argument | Argument[]`}},size:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`}],description:`Size of the component`,name:`size`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`PresentationProps`},required:!1,tags:{},type:{name:`enum`,raw:`ExtendedSize`,value:[{value:`"auto"`},{value:`"medium"`},{value:`"small"`},{value:`"large"`},{value:`"full"`}]}},label:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpTextProps`}],description:`A visible label for the field. Labels are always Sentence case.
If you do not provide a label, you should provide an aria-label or aria-labelledby attribute.`,name:`label`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpTextProps`},required:!1,tags:{},type:{name:`ReactNode`}},message:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`}],description:`For additional information (ex. date format mm/dd/yy)`,name:`message`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`},required:!1,tags:{},type:{name:`ReactNode`}},error:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`}],description:`Error message for the field`,name:`error`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`HelpMessageProps`},required:!1,tags:{},type:{name:`ReactNode`}},isDisabled:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:`Field cannot be interacted with, should be de-emphasized in the UI`,name:`isDisabled`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-disabled]`},type:{name:`boolean`}},isReadOnly:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:`Field cannot be modified. Should be made to not look like a editable field`,name:`isReadOnly`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-readonly]`},type:{name:`boolean`}},isRequired:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:`Field must be interacted with. Should be indicated in the UI`,name:`isRequired`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-required]`},type:{name:`boolean`}},isInvalid:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`}],description:"Field has an error. Should be made to look like an error.\nControls whether the value of `error` is displayed",name:`isInvalid`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldStatusProps`},required:!1,tags:{selector:`[data-invalid]`},type:{name:`boolean`}},name:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldDomProps`}],description:`Name of the Field`,name:`name`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/fields.ts`,name:`FieldDomProps`},required:!1,tags:{},type:{name:`string`}},isLoading:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`TypeLiteral`}],description:`When loading is true, the content will be replaced with a spinner.
When it is false, the content will be shown normally`,name:`isLoading`,required:!1,tags:{},type:{name:`boolean`}},loadingLabel:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`TypeLiteral`}],description:`aria accessibility label to inform screen-readers that it is loading`,name:`loadingLabel`,required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}export{T as n,w as t};