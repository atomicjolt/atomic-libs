import{w as f,j as l}from"./iframe-H3WVD6uk.js";import{R as u}from"./helpers-BnupucT2.js";import{D as S,E as h,W as w}from"./DismissableBanner.component-BQqA9Ght.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-LmDBjkX8.js";import"./useFocusable-vH-qHYxm.js";import"./useObjectRef-C_VEXxQR.js";import"./SSRProvider-DZakr_Zq.js";import"./useRenderProps-J9pgnvEn.js";import"./index-DrtVBOQt.js";import"./useTranslations-BvDVUcKe.js";import"./useLocalizedStringFormatter-B0UkXcY0.js";import"./context-BymdHnw9.js";import"./Banner.component-CTfhyM7V.js";import"./displayName-CEXLPPBu.js";import"./mixins-RfobH_1r.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./IconButton.component-2GZSRuYC.js";import"./MaterialIcon.component-Da9oeCz-.js";import"./Icons.styles-D3IN7Y91.js";import"./filterDOMProps-CeZl_uWj.js";import"./BaseButton-EUXC5BjT.js";import"./index-Dap4XM0T.js";import"./useFocusRing-BgNVHkNx.js";import"./useFocusWithin-Cvc683vt.js";import"./usePress-Gn_2lxD0.js";import"./useButton-BpPo_shQ.js";import"./useLink-BV-bbI6Z.js";import"./Loading.context-DKyRGiaj.js";import"./SpinnerLoader.component-BbmRvW88.js";import"./Spinner.component-CJMb-skB.js";import"./ProgressCircle.component-C9P0AMBa.js";import"./useLabel-B6TEX3Sp.js";import"./useLabels-B68y2Hj4.js";import"./useNumberFormatter-XNnQxqDM.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Loader.component-BWDQYNrM.js";import"./Flex.component-DlCLhnK-.js";import"./Checkmark.component-BNmLSqDt.js";import"./Button.component-BjqYmABa.js";const{fn:B}=__STORYBOOK_MODULE_TEST__,cr={title:"Banners/DismissableBanner",component:S,parameters:{cssprops:{banner:f}},argTypes:{...u,variant:{control:"select",options:["info","warning","success","error"]},iconVariant:{control:"select",options:["default","outlined","round","sharp","two-tone"]}}},r={args:{children:"Notification Settings Saved",variant:"info",icon:"info",onDismiss:B()}},o={render:t=>l.jsx(h,{...t}),args:{children:"Something went wrong"}},n={render:t=>l.jsx(w,{...t}),args:{children:"Something went wrong"}},dr=["Info","Error","Warning"];var i,e,s;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    children: "Notification Settings Saved",
    variant: "info",
    icon: "info",
    onDismiss: fn()
  }
}`,...(s=(e=r.parameters)==null?void 0:e.docs)==null?void 0:s.source}}};var p,a,m;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: props => <ErrorBanner {...props} />,
  args: {
    children: "Something went wrong"
  }
}`,...(m=(a=o.parameters)==null?void 0:a.docs)==null?void 0:m.source}}};var c,d,g;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: props => <WarningBanner {...props} />,
  args: {
    children: "Something went wrong"
  }
}`,...(g=(d=n.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};export{o as Error,r as Info,n as Warning,dr as __namedExportsOrder,cr as default};
