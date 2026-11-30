import{I as r,d as D}from"./helpers-bINrIqMt.js";import{F as v}from"./FileInput.component-Dk12zyRP.js";import"./iframe-BmxXzLjA.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-CtVnpjB8.js";import"./useFocusable-Dk29lQ-w.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./useButton-B9gm0zNa.js";import"./filterDOMProps-CeZl_uWj.js";import"./usePress-C4OWLSpL.js";import"./useRenderProps-DfXVZoG_.js";import"./index-SUrrfnhQ.js";import"./mixins-Barr6aQo.js";import"./SkeletonLoader.component-Bvx70x6W.js";import"./context-BYfezJFk.js";import"./useFocusRing-Dxz801rF.js";import"./useFocusWithin-RYnZiRt7.js";import"./DropZone.component-BOcrZ1xs.js";import"./useDescription-BJ1LTGd3.js";import"./useLocalizedStringFormatter-BVVXrs4I.js";import"./useHover-CGcr3uBQ.js";import"./VisuallyHidden-D2XIvKrz.js";import"./Loading.context-XOQ_jTL5.js";import"./FileTrigger.component-Can03_E2.js";import"./useForwardedRef-OO917c1V.js";import"./PressResponder-B7w_jvDO.js";import"./Message.component-C2UYzW3H.js";import"./index-DdSpldO2.js";import"./Message.context-CrPUzt6h.js";import"./ErrorMessage.component-BdX3QZl9.js";import"./ErrorMessage.context-CtBO6fZA.js";const{isReadOnly:ne,...x}=r;var i,n,l;const le={title:"Inputs/Choose State/FileInput",component:v,parameters:{layout:"centered"},argTypes:{...x,...D,size:{table:{defaultValue:{summary:'"medium"'}}},isDisabled:{...r.isDisabled,table:{...(i=r.isDisabled)==null?void 0:i.table,defaultValue:{summary:"false"}}},isRequired:{...r.isRequired,table:{...(n=r.isRequired)==null?void 0:n.table,defaultValue:{summary:"false"}}},isInvalid:{...r.isInvalid,table:{...(l=r.isInvalid)==null?void 0:l.table,defaultValue:{summary:"false"}}},file:{control:!1},onChange:{action:"onChange",table:{category:"Events"}}}},e={args:{label:"Choose a file..."}},a={args:{...e.args,file:new File(["test"],"test.txt")},parameters:{docs:{source:{code:`<FileInput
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
