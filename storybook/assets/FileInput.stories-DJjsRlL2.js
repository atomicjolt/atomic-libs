import{I as r,d as D}from"./helpers-C4kCQ-u3.js";import{F as v}from"./FileInput.component-Ca5ngzpj.js";import"./iframe-Bo9xiwL-.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-C9Ob6ciQ.js";import"./useFocusable-DgXTnOD6.js";import"./useObjectRef-DiUC--kx.js";import"./SSRProvider-eu_FXDRm.js";import"./useButton-DXLq_q2O.js";import"./filterDOMProps-CeZl_uWj.js";import"./usePress-DRtqilon.js";import"./useRenderProps-BnlTWYGw.js";import"./index-B_9Z6Wt9.js";import"./mixins-CHsKzAQl.js";import"./SkeletonLoader.component-BmH0ZJBy.js";import"./context-Bv5OJANc.js";import"./useFocusRing-aqU-DO8j.js";import"./useFocusWithin-CjccIMhh.js";import"./DropZone.component-BapeGJHQ.js";import"./useDescription-F5Y6Znk6.js";import"./useLocalizedStringFormatter-BjNPL43o.js";import"./useHover-Fbg3b8CC.js";import"./VisuallyHidden-BPl4VZ5O.js";import"./Loading.context-9rk1PD52.js";import"./FileTrigger.component-Dw_FNGoo.js";import"./useForwardedRef-guisFsbe.js";import"./PressResponder-CnPginHh.js";import"./Message.component-Dh13QLZR.js";import"./index-CqrU4GCL.js";import"./Message.context-BKN4OQi9.js";import"./ErrorMessage.component-weib-r9d.js";import"./ErrorMessage.context-CzYFuD4E.js";const{isReadOnly:ne,...x}=r;var i,n,l;const le={title:"Inputs/Choose State/FileInput",component:v,parameters:{layout:"centered"},argTypes:{...x,...D,size:{table:{defaultValue:{summary:'"medium"'}}},isDisabled:{...r.isDisabled,table:{...(i=r.isDisabled)==null?void 0:i.table,defaultValue:{summary:"false"}}},isRequired:{...r.isRequired,table:{...(n=r.isRequired)==null?void 0:n.table,defaultValue:{summary:"false"}}},isInvalid:{...r.isInvalid,table:{...(l=r.isInvalid)==null?void 0:l.table,defaultValue:{summary:"false"}}},file:{control:!1},onChange:{action:"onChange",table:{category:"Events"}}}},e={args:{label:"Choose a file..."}},a={args:{...e.args,file:new File(["test"],"test.txt")},parameters:{docs:{source:{code:`<FileInput
  label="Choose a file..."
  file={new File(["test"], "test.txt")}
/>`}}}},s={args:{...e.args,isInvalid:!0,error:"Please choose a file"}},t={args:{...e.args,isDisabled:!0}},o={args:{...e.args,isLoading:!0,loadingLabel:"Loading"}},me=["Primary","WithFile","WithError","Disabled","Loading"];var m,p,d;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    label: "Choose a file..."
  }
}`,...(d=(p=e.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};var c,u,g;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    file: new File(["test"], "test.txt")
  },
  parameters: {
    docs: {
      source: {
        code: \`<FileInput
  label="Choose a file..."
  file={new File(["test"], "test.txt")}
/>\`
      }
    }
  }
}`,...(g=(u=a.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var f,b,y;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isInvalid: true,
    error: "Please choose a file"
  }
}`,...(y=(b=s.parameters)==null?void 0:b.docs)==null?void 0:y.source}}};var h,I,F;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isDisabled: true
  }
}`,...(F=(I=t.parameters)==null?void 0:I.docs)==null?void 0:F.source}}};var C,L,P;o.parameters={...o.parameters,docs:{...(C=o.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isLoading: true,
    loadingLabel: "Loading"
  }
}`,...(P=(L=o.parameters)==null?void 0:L.docs)==null?void 0:P.source}}};export{t as Disabled,o as Loading,e as Primary,s as WithError,a as WithFile,me as __namedExportsOrder,le as default};
