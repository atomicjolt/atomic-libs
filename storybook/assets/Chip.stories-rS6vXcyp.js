import{P as E}from"./helpers-C4kCQ-u3.js";import{C as A}from"./Chip.component-OicIWmVF.js";import"./iframe-Bo9xiwL-.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-C9Ob6ciQ.js";import"./useFocusable-DgXTnOD6.js";import"./useObjectRef-DiUC--kx.js";import"./SSRProvider-eu_FXDRm.js";import"./filterDOMProps-CeZl_uWj.js";import"./useSelectableList-BK8NjNZs.js";import"./useSelectableItem-Dxy0auvR.js";import"./usePress-DRtqilon.js";import"./useEvent-ClQgNHFx.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-BFQV0GLS.js";import"./context-Bv5OJANc.js";import"./useDescription-F5Y6Znk6.js";import"./DOMLayoutDelegate-DtoFeR18.js";import"./useCollator-60cur19X.js";import"./useField-SfFFnUxJ.js";import"./useLabel-CFEzDy-f.js";import"./useLabels-UgNW6Qir.js";import"./useFocusWithin-CjccIMhh.js";import"./useHighlightSelectionDescription-DuYmIeuM.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./useUpdateEffect-BXT0Yph3.js";import"./useLocalizedStringFormatter-BjNPL43o.js";import"./useHasTabbableChild-Cgqa1JVL.js";import"./getScrollParent-BL0kfGii.js";import"./useLink-B405196K.js";import"./IconButton.component-VFNqY6e1.js";import"./BaseButton-DMq3r57k.js";import"./mixins-CHsKzAQl.js";import"./index-CqrU4GCL.js";import"./useRenderProps-BnlTWYGw.js";import"./index-B_9Z6Wt9.js";import"./useFocusRing-aqU-DO8j.js";import"./useButton-DXLq_q2O.js";import"./Loading.context-9rk1PD52.js";import"./SpinnerLoader.component-DMevpmd9.js";import"./Spinner.component-Cz9Dkhn1.js";import"./ProgressCircle.component-iLrzvzYu.js";import"./useNumberFormatter-Bv5cI3Hx.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Loader.component-CZAx7Zis.js";import"./Flex.component-B_mOAHkw.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C4JLrpVy.js";import"./MaterialIcon.component-CCYJj4ZX.js";import"./Icons.styles-BvoOCAlB.js";const{fn:w}=__STORYBOOK_MODULE_TEST__,Wr={title:"Chips/Chip",component:A,parameters:{layout:"centered"},argTypes:{children:{type:"string"},variant:{control:"select",options:["default","warning","success","danger"]},onRemove:{description:"Function to call when the chip is removed",table:{category:"Events"}},onAction:{table:{disable:!0}}}},r={args:{children:"Chip"}},e={args:{...r.args,onRemove:w()}},s={args:{...r.args,variant:"warning"}},a={args:{...r.args,variant:"success"}},o={args:{...r.args,variant:"danger"}},t={args:{...e.args,isDisabled:!0}},i={args:{...r.args,onPress:w()},argTypes:{...E}},Br=["Primary","Removable","Warning","Success","Danger","Disabled","Pressable"];var m,p,n;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    children: "Chip"
  }
}`,...(n=(p=r.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};var c,g,d;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    onRemove: fn()
  }
}`,...(d=(g=e.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};var u,l,v;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "warning"
  }
}`,...(v=(l=s.parameters)==null?void 0:l.docs)==null?void 0:v.source}}};var y,b,P;a.parameters={...a.parameters,docs:{...(y=a.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "success"
  }
}`,...(P=(b=a.parameters)==null?void 0:b.docs)==null?void 0:P.source}}};var h,S,_;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "danger"
  }
}`,...(_=(S=o.parameters)==null?void 0:S.docs)==null?void 0:_.source}}};var T,f,C;t.parameters={...t.parameters,docs:{...(T=t.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    ...Removable.args,
    isDisabled: true
  }
}`,...(C=(f=t.parameters)==null?void 0:f.docs)==null?void 0:C.source}}};var D,R,O;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    onPress: fn()
  },
  argTypes: {
    ...PressableArgTypes
  }
}`,...(O=(R=i.parameters)==null?void 0:R.docs)==null?void 0:O.source}}};export{o as Danger,t as Disabled,i as Pressable,r as Primary,e as Removable,a as Success,s as Warning,Br as __namedExportsOrder,Wr as default};
