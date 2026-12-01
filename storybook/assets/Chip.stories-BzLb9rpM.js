import{P as E}from"./helpers-BnupucT2.js";import{C as A}from"./Chip.component-B0DBkD66.js";import"./iframe-H3WVD6uk.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-LmDBjkX8.js";import"./useFocusable-vH-qHYxm.js";import"./useObjectRef-C_VEXxQR.js";import"./SSRProvider-DZakr_Zq.js";import"./filterDOMProps-CeZl_uWj.js";import"./useSelectableList-j0yQFDKm.js";import"./useSelectableItem-xzSBCWOS.js";import"./usePress-Gn_2lxD0.js";import"./useEvent-Dsy3yV_r.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-L8L6V_iq.js";import"./context-BymdHnw9.js";import"./useDescription-azygO1fL.js";import"./DOMLayoutDelegate-D3ZSHuCx.js";import"./useCollator-CP3bTVVi.js";import"./useField-Yd8-hpIh.js";import"./useLabel-B6TEX3Sp.js";import"./useLabels-B68y2Hj4.js";import"./useFocusWithin-Cvc683vt.js";import"./useHighlightSelectionDescription-DzRfqb7s.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./useUpdateEffect-CXvc19GQ.js";import"./useLocalizedStringFormatter-B0UkXcY0.js";import"./useHasTabbableChild-DACDJdmh.js";import"./getScrollParent-BL0kfGii.js";import"./useLink-BV-bbI6Z.js";import"./IconButton.component-2GZSRuYC.js";import"./MaterialIcon.component-Da9oeCz-.js";import"./useRenderProps-J9pgnvEn.js";import"./index-DrtVBOQt.js";import"./Icons.styles-D3IN7Y91.js";import"./BaseButton-EUXC5BjT.js";import"./mixins-RfobH_1r.js";import"./index-Dap4XM0T.js";import"./useFocusRing-BgNVHkNx.js";import"./useButton-BpPo_shQ.js";import"./Loading.context-DKyRGiaj.js";import"./SpinnerLoader.component-BbmRvW88.js";import"./Spinner.component-CJMb-skB.js";import"./ProgressCircle.component-C9P0AMBa.js";import"./useNumberFormatter-XNnQxqDM.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Loader.component-BWDQYNrM.js";import"./Flex.component-DlCLhnK-.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BNmLSqDt.js";const{fn:w}=__STORYBOOK_MODULE_TEST__,Wr={title:"Chips/Chip",component:A,parameters:{layout:"centered"},argTypes:{children:{type:"string"},variant:{control:"select",options:["default","warning","success","danger"]},onRemove:{description:"Function to call when the chip is removed",table:{category:"Events"}},onAction:{table:{disable:!0}}}},r={args:{children:"Chip"}},e={args:{...r.args,onRemove:w()}},s={args:{...r.args,variant:"warning"}},a={args:{...r.args,variant:"success"}},o={args:{...r.args,variant:"danger"}},t={args:{...e.args,isDisabled:!0}},i={args:{...r.args,onPress:w()},argTypes:{...E}},Br=["Primary","Removable","Warning","Success","Danger","Disabled","Pressable"];var m,p,n;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
