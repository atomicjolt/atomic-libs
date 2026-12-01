import{w as f,j as l}from"./iframe-ec9B4GQv.js";import{R as u}from"./helpers-Bkjsamof.js";import{D as S,E as h,W as w}from"./DismissableBanner.component-CHBXhRNP.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-DBNPPRSX.js";import"./useFocusable-kqOf9hCg.js";import"./useObjectRef-BWKPmz46.js";import"./SSRProvider-DOF0XmQ2.js";import"./useRenderProps-Bc8VOaF3.js";import"./index-CBjKvOJ2.js";import"./useTranslations-CQCM_Z22.js";import"./useLocalizedStringFormatter-mjH2n0Qf.js";import"./context-DbTLF7vv.js";import"./Banner.component-DlWeszut.js";import"./displayName-CEXLPPBu.js";import"./mixins-hFhjTf_P.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./IconButton.component-CAe5SA8p.js";import"./MaterialIcon.component-DIzBeq7t.js";import"./Icons.styles-lAUpXTeI.js";import"./filterDOMProps-CeZl_uWj.js";import"./BaseButton-CfIOhegq.js";import"./index-BF9GtI8q.js";import"./useFocusRing-CNWKjXiJ.js";import"./useFocusWithin-Clk-oMPR.js";import"./usePress-CYHIjFyA.js";import"./useButton-Ogjlf_JQ.js";import"./useLink-BBvlQ6Mc.js";import"./Loading.context-DmqOMZp-.js";import"./SpinnerLoader.component-B9WfDeUf.js";import"./Loader.component-DEgh0XB8.js";import"./Flex.component-oSndixDD.js";import"./Checkmark.component-D-ZhrqG3.js";import"./Spinner.component-Bl7NhJPV.js";import"./ProgressCircle.component-BnzjFWTs.js";import"./useLabel-CwEQBRol.js";import"./useLabels-BYAFS1HK.js";import"./useNumberFormatter-Co6uPhD7.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Button.component-Cdg_qgdT.js";const{fn:B}=__STORYBOOK_MODULE_TEST__,cr={title:"Banners/DismissableBanner",component:S,parameters:{cssprops:{banner:f}},argTypes:{...u,variant:{control:"select",options:["info","warning","success","error"]},iconVariant:{control:"select",options:["default","outlined","round","sharp","two-tone"]}}},r={args:{children:"Notification Settings Saved",variant:"info",icon:"info",onDismiss:B()}},o={render:t=>l.jsx(h,{...t}),args:{children:"Something went wrong"}},n={render:t=>l.jsx(w,{...t}),args:{children:"Something went wrong"}},dr=["Info","Error","Warning"];var i,e,s;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
