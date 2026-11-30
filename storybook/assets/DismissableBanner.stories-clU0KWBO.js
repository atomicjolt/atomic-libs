import{w as f,j as l}from"./iframe-Bo9xiwL-.js";import{R as u}from"./helpers-C4kCQ-u3.js";import{D as S,E as h,W as w}from"./DismissableBanner.component-DuVqHY5O.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-C9Ob6ciQ.js";import"./useFocusable-DgXTnOD6.js";import"./useObjectRef-DiUC--kx.js";import"./SSRProvider-eu_FXDRm.js";import"./useRenderProps-BnlTWYGw.js";import"./index-B_9Z6Wt9.js";import"./useTranslations-C4cInYxB.js";import"./useLocalizedStringFormatter-BjNPL43o.js";import"./context-Bv5OJANc.js";import"./Banner.component-D9e9Fp-K.js";import"./displayName-CEXLPPBu.js";import"./mixins-CHsKzAQl.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./IconButton.component-VFNqY6e1.js";import"./BaseButton-DMq3r57k.js";import"./index-CqrU4GCL.js";import"./useFocusRing-aqU-DO8j.js";import"./useFocusWithin-CjccIMhh.js";import"./usePress-DRtqilon.js";import"./useButton-DXLq_q2O.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLink-B405196K.js";import"./Loading.context-9rk1PD52.js";import"./SpinnerLoader.component-DMevpmd9.js";import"./Spinner.component-Cz9Dkhn1.js";import"./ProgressCircle.component-iLrzvzYu.js";import"./useLabel-CFEzDy-f.js";import"./useLabels-UgNW6Qir.js";import"./useNumberFormatter-Bv5cI3Hx.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Loader.component-CZAx7Zis.js";import"./Flex.component-B_mOAHkw.js";import"./Checkmark.component-C4JLrpVy.js";import"./MaterialIcon.component-CCYJj4ZX.js";import"./Icons.styles-BvoOCAlB.js";import"./Button.component-C7v56exC.js";const{fn:B}=__STORYBOOK_MODULE_TEST__,cr={title:"Banners/DismissableBanner",component:S,parameters:{cssprops:{banner:f}},argTypes:{...u,variant:{control:"select",options:["info","warning","success","error"]},iconVariant:{control:"select",options:["default","outlined","round","sharp","two-tone"]}}},r={args:{children:"Notification Settings Saved",variant:"info",icon:"info",onDismiss:B()}},o={render:t=>l.jsx(h,{...t}),args:{children:"Something went wrong"}},n={render:t=>l.jsx(w,{...t}),args:{children:"Something went wrong"}},dr=["Info","Error","Warning"];var i,e,s;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
