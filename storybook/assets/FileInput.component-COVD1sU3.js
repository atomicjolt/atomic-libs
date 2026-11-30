import{g as i,R as H,j as e,r as E}from"./iframe-DgEIgRJL.js";import{$ as B}from"./useButton-DJxzHwCK.js";import{e as g,$ as U}from"./useObjectRef-Cymapdz8.js";import{u as W}from"./useRenderProps-iztx6gid.js";import{m as y}from"./mixins-DwVyx3XF.js";import{S as C}from"./SkeletonLoader.component-DHinwNLD.js";import{u as J}from"./useFocusRing-BGbkkkuE.js";import{D as Z}from"./DropZone.component-DcJIdQw8.js";import{u as G}from"./Loading.context-CtSbd-3c.js";import{F as K}from"./FileTrigger.component-N0-lOGw7.js";import{M as O}from"./Message.component-Bj26TXOr.js";import{E as Q}from"./ErrorMessage.component-B3JiHyTY.js";const X=i(C)`
  width: 287px;
  max-width: 100%;
  height: 38px;
  display: inline-block;
`,Y=i.span`
  flex: 0 1 200px;
  min-width: 0;
  min-height: 38px;
  display: inline-block;
  padding: 11px 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
`,P=i.strong`
  ${y.Bold}
  background-color: var(--background-clr-subtle);
  color: var(--text-clr-secondary);
  min-height: 38px;
  padding: 8px 16px;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  border-left: 1px solid var(--file-input-border-clr);
`,v=i.button`
  ${y.Regular}
  ${y.FocusVisible(2)}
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
    ${P} {
      color: var(--text-clr);
      background-color: var(--background-clr-subtle-hover);
    }
  }
`,k=i.div`
  --file-input-border-clr: var(--input-border-clr);
  max-width: 100%;

  &[data-disabled] {
    ${v} {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }
`,N=H.forwardRef(function(t,r){const c=g(t.id),l=g(),n=g(),{file:m,onChange:a,label:p,error:s,message:d,isDisabled:h=!1,isRequired:x=!1,isInvalid:u=!1,className:w,placeholder:q="No file selected",size:L="medium",id:V=c,acceptedFileTypes:S,name:j,isLoading:ae,loadingLabel:te,"aria-label":R,"aria-labelledby":$,"aria-describedby":D,"aria-details":A,...T}=t,_=[D,d?n:void 0,u&&s?l:void 0].filter(Boolean).join(" ")||void 0,{isLoading:M,loadingLabel:z}=G(t),F=W({componentClassName:"aje-input__file",className:w,size:L,selectors:{"data-invalid":u,"data-disabled":h,"data-required":x}});return M?e.jsx(k,{...F,children:e.jsx(X,{title:z,children:e.jsx("rect",{x:"0",y:"0",width:"100%",height:"100%",rx:"5",ry:"5"})})}):e.jsx(k,{...F,...T,children:e.jsx(Z,{onDrop:f=>{const I=f.items.filter(b=>b.kind==="file");I.length>0&&I[0].getFile().then(b=>a==null?void 0:a(b))},children:e.jsxs(K,{ref:r,id:V,acceptedFileTypes:S,onSelect:f=>a==null?void 0:a(f[0]||null),name:j,children:[e.jsx(ee,{file:m,label:p,placeholder:q,isRequired:x,isDisabled:h,"aria-label":R,"aria-labelledby":$,"aria-describedby":_,"aria-details":A}),d&&e.jsx(O,{id:n,children:d}),u&&s&&e.jsx(Q,{id:l,isInvalid:!0,children:s})]})})})});function ee(o){const{file:t,label:r,placeholder:c,isRequired:l,isDisabled:n,...m}=o,a=E.useRef(null),{buttonProps:p}=B({isDisabled:n,...m},a),{focusProps:s}=J();return e.jsxs(v,{...U(p,s),children:[e.jsx(Y,{children:t?t.name:c}),e.jsxs(P,{children:[r,l&&e.jsx("span",{"aria-hidden":"true",children:" *"})]})]})}try{N.displayName="FileInput",N.__docgenInfo={description:`FileInput component. Used to select singular files

Check out [FileTrigger](?path=/docs/buttons-filetrigger--overview) for a more general file selection component`,displayName:"FileInput",filePath:"/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx",methods:[],props:{file:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx",name:"FileInputProps"}],description:"The currently selected file (controlled)",name:"file",parent:{fileName:"atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx",name:"FileInputProps"},required:!1,tags:{},type:{name:"File | null"}},onChange:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx",name:"FileInputProps"}],description:"Called with the selected or dropped file, or null",name:"onChange",parent:{fileName:"atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx",name:"FileInputProps"},required:!1,tags:{},type:{name:"((f: File | null) => void)"}},placeholder:{defaultValue:{value:'"No file selected"'},declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx",name:"FileInputProps"}],description:"Text shown when no file is selected",name:"placeholder",parent:{fileName:"atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx",name:"FileInputProps"},required:!1,tags:{default:'"No file selected"'},type:{name:"string"}},acceptedFileTypes:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx",name:"FileInputProps"}],description:`Array of accepted file types

[MDN Docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/accept)`,name:"acceptedFileTypes",parent:{fileName:"atomic-libs/packages/atomic-elements/src/components/Inputs/FileInput/FileInput.component.tsx",name:"FileInputProps"},required:!1,tags:{},type:{name:"string[]"}},isDisabled:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"}],description:"Field cannot be interacted with, should be de-emphasized in the UI",name:"isDisabled",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"},required:!1,tags:{selector:"[data-disabled]"},type:{name:"boolean"}},id:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"DomProps"}],description:"Unique id for the component",name:"id",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"DomProps"},required:!1,tags:{},type:{name:"string"}},error:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"}],description:"Error message for the field",name:"error",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"},required:!1,tags:{},type:{name:"ReactNode"}},size:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"PresentationProps"}],description:"Size of the component",name:"size",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"PresentationProps"},required:!1,tags:{},type:{name:"enum",raw:"ExtendedSize",value:[{value:'"small"'},{value:'"medium"'},{value:'"large"'},{value:'"auto"'},{value:'"full"'}]}},isLoading:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"TypeLiteral"}],description:`When loading is true, the content will be replaced with a spinner.
When it is false, the content will be shown normally`,name:"isLoading",required:!1,tags:{},type:{name:"boolean"}},loadingLabel:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"TypeLiteral"}],description:"aria accessibility label to inform screen-readers that it is loading",name:"loadingLabel",required:!1,tags:{},type:{name:"string"}},className:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"PresentationProps"}],description:`Add classes to the root element of the component.
Refer to this for possible values: https://github.com/JedWatson/classnames#readme`,name:"className",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"PresentationProps"},required:!1,tags:{},type:{name:"Argument | Argument[]"}},label:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpTextProps"}],description:`A visible label for the field. Labels are always Sentence case.
If you do not provide a label, you should provide an aria-label or aria-labelledby attribute.`,name:"label",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpTextProps"},required:!1,tags:{},type:{name:"ReactNode"}},isRequired:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"}],description:"Field must be interacted with. Should be indicated in the UI",name:"isRequired",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"},required:!1,tags:{selector:"[data-required]"},type:{name:"boolean"}},isInvalid:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"}],description:"Field has an error. Should be made to look like an error.\nControls whether the value of `error` is displayed",name:"isInvalid",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldStatusProps"},required:!1,tags:{selector:"[data-invalid]"},type:{name:"boolean"}},name:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldDomProps"}],description:"Name of the Field",name:"name",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"FieldDomProps"},required:!1,tags:{},type:{name:"string"}},message:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"}],description:"For additional information (ex. date format mm/dd/yy)",name:"message",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/fields.ts",name:"HelpMessageProps"},required:!1,tags:{},type:{name:"ReactNode"}},"aria-label":{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"AriaLabelProps"}],description:"",name:"aria-label",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"AriaLabelProps"},required:!1,tags:{},type:{name:"string"}},"aria-labelledby":{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"AriaLabelProps"}],description:"",name:"aria-labelledby",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"AriaLabelProps"},required:!1,tags:{},type:{name:"string"}},"aria-describedby":{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"AriaLabelProps"}],description:"",name:"aria-describedby",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"AriaLabelProps"},required:!1,tags:{},type:{name:"string"}},"aria-details":{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"AriaLabelProps"}],description:"",name:"aria-details",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"AriaLabelProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}export{N as F};
