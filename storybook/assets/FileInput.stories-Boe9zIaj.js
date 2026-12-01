import{I as r,d as D}from"./helpers-DzPrqJf5.js";import{F as v}from"./FileInput.component-DEAIPnWC.js";import"./iframe-D0sFwd4Q.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-D5sVd7gR.js";import"./useFocusable-ACmZm6Qh.js";import"./useObjectRef-B8wPKGbw.js";import"./SSRProvider-BapxASXZ.js";import"./useButton-DAo7xOF7.js";import"./filterDOMProps-CeZl_uWj.js";import"./usePress-B1nXpcjU.js";import"./useRenderProps-BpXcgCx_.js";import"./index-DbsiEl6S.js";import"./mixins-DOXUOub5.js";import"./SkeletonLoader.component-0VMIsDgx.js";import"./context-AWuOsNBq.js";import"./useFocusRing-D4iHP4dN.js";import"./useFocusWithin-bE1tGCOZ.js";import"./DropZone.component-CrPR6S64.js";import"./useDescription-BxL-7RTX.js";import"./useLocalizedStringFormatter-DZIVTt4G.js";import"./useHover-B101mUsK.js";import"./VisuallyHidden-BwnkY_fr.js";import"./Loading.context-CB0ZnGBr.js";import"./FileTrigger.component-IrddXqdP.js";import"./useForwardedRef-mPlgc-ts.js";import"./PressResponder-BgVnFaf2.js";import"./Message.component-DHu9VfZ5.js";import"./index-CVbAdm-P.js";import"./Message.context-Cdkonz1G.js";import"./ErrorMessage.component-Du_z71DU.js";import"./ErrorMessage.context-BgKAmOe7.js";const{isReadOnly:ne,...x}=r;var i,n,l;const le={title:"Inputs/Choose State/FileInput",component:v,parameters:{layout:"centered"},argTypes:{...x,...D,size:{table:{defaultValue:{summary:'"medium"'}}},isDisabled:{...r.isDisabled,table:{...(i=r.isDisabled)==null?void 0:i.table,defaultValue:{summary:"false"}}},isRequired:{...r.isRequired,table:{...(n=r.isRequired)==null?void 0:n.table,defaultValue:{summary:"false"}}},isInvalid:{...r.isInvalid,table:{...(l=r.isInvalid)==null?void 0:l.table,defaultValue:{summary:"false"}}},file:{control:!1},onChange:{action:"onChange",table:{category:"Events"}}}},e={args:{label:"Choose a file..."}},a={args:{...e.args,file:new File(["test"],"test.txt")},parameters:{docs:{source:{code:`<FileInput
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
