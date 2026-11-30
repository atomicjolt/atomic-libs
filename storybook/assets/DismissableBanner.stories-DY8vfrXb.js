import{w as f,j as l}from"./iframe-DgEIgRJL.js";import{D as u,E as S,W as h}from"./DismissableBanner.component-CcPyLEth.js";import{R as w}from"./helpers-DY66x9ht.js";import"./preload-helper-Dp1pzeXC.js";import"./useRenderProps-iztx6gid.js";import"./index-Biy0CUoC.js";import"./useTranslations-xoheOTIR.js";import"./useLocalizedStringFormatter-CCvumRy5.js";import"./context-EXcZGYq1.js";import"./SSRProvider-DD5VVKJU.js";import"./Banner.component-DHYag5N7.js";import"./displayName-CEXLPPBu.js";import"./mixins-DwVyx3XF.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./IconButton.component-DDZkRKxl.js";import"./MaterialIcon.component-I3-mJHvq.js";import"./Icons.styles-ic8cRInP.js";import"./useObjectRef-Cymapdz8.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFocusable-BuTTYO6D.js";import"./BaseButton-yrWz_9zZ.js";import"./index-B3MjBKOG.js";import"./useFocusRing-BGbkkkuE.js";import"./useFocusWithin-DIW6wNL4.js";import"./usePress-BwDkhkxs.js";import"./useButton-DJxzHwCK.js";import"./useLink-B-5lFmx0.js";import"./Loading.context-CtSbd-3c.js";import"./SpinnerLoader.component-dTSh5ciI.js";import"./Loader.component-B99t_0s7.js";import"./Flex.component-DnI0BI93.js";import"./Checkmark.component-CInm2FMM.js";import"./Spinner.component-BrFlUGtV.js";import"./ProgressCircle.component-CTdLpa3O.js";import"./useLabel-C-7vBHBj.js";import"./useLabels-DIVqcXgp.js";import"./useNumberFormatter-DZILMUMk.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Button.component-DamaHZlo.js";import"./scale-CqCDTNu0.js";import"./Collection-XTs81Cnz.js";const{fn:B}=__STORYBOOK_MODULE_TEST__,cr={title:"Banners/DismissableBanner",component:u,parameters:{cssprops:{banner:f}},argTypes:{...w,variant:{control:"select",options:["info","warning","success","error"]},iconVariant:{control:"select",options:["default","outlined","round","sharp","two-tone"]}}},r={args:{children:"Notification Settings Saved",variant:"info",icon:"info",onDismiss:B()}},o={render:t=>l.jsx(S,{...t}),args:{children:"Something went wrong"}},n={render:t=>l.jsx(h,{...t}),args:{children:"Something went wrong"}},dr=["Info","Error","Warning"];var i,e,s;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
