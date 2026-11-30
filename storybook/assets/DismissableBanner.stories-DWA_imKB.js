import{w as f,j as l}from"./iframe-BmxXzLjA.js";import{R as u}from"./helpers-bINrIqMt.js";import{D as S,E as h,W as w}from"./DismissableBanner.component-aKuRCrxz.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-CtVnpjB8.js";import"./useFocusable-Dk29lQ-w.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./useRenderProps-DfXVZoG_.js";import"./index-SUrrfnhQ.js";import"./useTranslations-Bc6HS-kU.js";import"./useLocalizedStringFormatter-BVVXrs4I.js";import"./context-BYfezJFk.js";import"./Banner.component-D4TtaBOj.js";import"./displayName-CEXLPPBu.js";import"./mixins-Barr6aQo.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./IconButton.component-NC7ePSfZ.js";import"./BaseButton-c5DGRfG4.js";import"./index-DdSpldO2.js";import"./useFocusRing-Dxz801rF.js";import"./useFocusWithin-RYnZiRt7.js";import"./usePress-C4OWLSpL.js";import"./useButton-B9gm0zNa.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLink-hfX5F6AU.js";import"./Loading.context-XOQ_jTL5.js";import"./SpinnerLoader.component-C3q-Ypbk.js";import"./Loader.component-CCwa-TX9.js";import"./Flex.component-BNRMpBVI.js";import"./Checkmark.component-BD7JNrhN.js";import"./Spinner.component-D91oQfaZ.js";import"./ProgressCircle.component-BkgeZs3a.js";import"./useLabel-BmyKd_4x.js";import"./useLabels-DHXi0b3v.js";import"./useNumberFormatter-C9pk7dwF.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./MaterialIcon.component-Dh0g0baU.js";import"./Icons.styles-5QjWkmnH.js";import"./Button.component-DqWvRjgw.js";const{fn:B}=__STORYBOOK_MODULE_TEST__,cr={title:"Banners/DismissableBanner",component:S,parameters:{cssprops:{banner:f}},argTypes:{...u,variant:{control:"select",options:["info","warning","success","error"]},iconVariant:{control:"select",options:["default","outlined","round","sharp","two-tone"]}}},r={args:{children:"Notification Settings Saved",variant:"info",icon:"info",onDismiss:B()}},o={render:t=>l.jsx(h,{...t}),args:{children:"Something went wrong"}},n={render:t=>l.jsx(w,{...t}),args:{children:"Something went wrong"}},dr=["Info","Error","Warning"];var i,e,s;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
