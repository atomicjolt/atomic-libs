import{I as r,d as D}from"./helpers-DY66x9ht.js";import{F as v}from"./FileInput.component-COVD1sU3.js";import"./iframe-DgEIgRJL.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-XTs81Cnz.js";import"./useFocusable-BuTTYO6D.js";import"./useObjectRef-Cymapdz8.js";import"./SSRProvider-DD5VVKJU.js";import"./useButton-DJxzHwCK.js";import"./filterDOMProps-CeZl_uWj.js";import"./usePress-BwDkhkxs.js";import"./useRenderProps-iztx6gid.js";import"./index-Biy0CUoC.js";import"./mixins-DwVyx3XF.js";import"./SkeletonLoader.component-DHinwNLD.js";import"./context-EXcZGYq1.js";import"./useFocusRing-BGbkkkuE.js";import"./useFocusWithin-DIW6wNL4.js";import"./DropZone.component-DcJIdQw8.js";import"./useDescription-V1Qi_xcy.js";import"./useLocalizedStringFormatter-CCvumRy5.js";import"./useHover-741yKCJZ.js";import"./VisuallyHidden-CO8s4oM6.js";import"./Loading.context-CtSbd-3c.js";import"./FileTrigger.component-N0-lOGw7.js";import"./useForwardedRef-DGEZx_LS.js";import"./PressResponder-ByAJyko8.js";import"./Message.component-Bj26TXOr.js";import"./index-B3MjBKOG.js";import"./Message.context-DgfoOAMw.js";import"./ErrorMessage.component-B3JiHyTY.js";import"./ErrorMessage.context-CLPxMDh4.js";const{isReadOnly:ne,...x}=r;var i,n,l;const le={title:"Inputs/Choose State/FileInput",component:v,parameters:{layout:"centered"},argTypes:{...x,...D,size:{table:{defaultValue:{summary:'"medium"'}}},isDisabled:{...r.isDisabled,table:{...(i=r.isDisabled)==null?void 0:i.table,defaultValue:{summary:"false"}}},isRequired:{...r.isRequired,table:{...(n=r.isRequired)==null?void 0:n.table,defaultValue:{summary:"false"}}},isInvalid:{...r.isInvalid,table:{...(l=r.isInvalid)==null?void 0:l.table,defaultValue:{summary:"false"}}},file:{control:!1},onChange:{action:"onChange",table:{category:"Events"}}}},e={args:{label:"Choose a file..."}},a={args:{...e.args,file:new File(["test"],"test.txt")},parameters:{docs:{source:{code:`<FileInput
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
