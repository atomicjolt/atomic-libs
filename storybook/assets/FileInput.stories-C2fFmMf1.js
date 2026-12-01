import{I as r,d as D}from"./helpers-BnupucT2.js";import{F as v}from"./FileInput.component-D0Ks03hM.js";import"./iframe-H3WVD6uk.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-LmDBjkX8.js";import"./useFocusable-vH-qHYxm.js";import"./useObjectRef-C_VEXxQR.js";import"./SSRProvider-DZakr_Zq.js";import"./useButton-BpPo_shQ.js";import"./filterDOMProps-CeZl_uWj.js";import"./usePress-Gn_2lxD0.js";import"./useRenderProps-J9pgnvEn.js";import"./index-DrtVBOQt.js";import"./mixins-RfobH_1r.js";import"./SkeletonLoader.component-sx5vvs6Q.js";import"./context-BymdHnw9.js";import"./useFocusRing-BgNVHkNx.js";import"./useFocusWithin-Cvc683vt.js";import"./DropZone.component-ojrmZZS0.js";import"./useDescription-azygO1fL.js";import"./useLocalizedStringFormatter-B0UkXcY0.js";import"./useHover-BCVBEKgD.js";import"./VisuallyHidden-DYze_nox.js";import"./Loading.context-DKyRGiaj.js";import"./FileTrigger.component-cMK4JJXh.js";import"./useForwardedRef-UcVcjXeL.js";import"./PressResponder-BcMJkbMc.js";import"./Message.component-qNjEZmW9.js";import"./index-Dap4XM0T.js";import"./Message.context-AOIxCdNf.js";import"./ErrorMessage.component-CownkKjY.js";import"./ErrorMessage.context-C6F-o_1M.js";const{isReadOnly:ne,...x}=r;var i,n,l;const le={title:"Inputs/Choose State/FileInput",component:v,parameters:{layout:"centered"},argTypes:{...x,...D,size:{table:{defaultValue:{summary:'"medium"'}}},isDisabled:{...r.isDisabled,table:{...(i=r.isDisabled)==null?void 0:i.table,defaultValue:{summary:"false"}}},isRequired:{...r.isRequired,table:{...(n=r.isRequired)==null?void 0:n.table,defaultValue:{summary:"false"}}},isInvalid:{...r.isInvalid,table:{...(l=r.isInvalid)==null?void 0:l.table,defaultValue:{summary:"false"}}},file:{control:!1},onChange:{action:"onChange",table:{category:"Events"}}}},e={args:{label:"Choose a file..."}},a={args:{...e.args,file:new File(["test"],"test.txt")},parameters:{docs:{source:{code:`<FileInput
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
