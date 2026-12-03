import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as t,Ot as n,d as r,dt as i,kt as a,n as o,r as s,v as c}from"./iframe-CW8RFhQs.js";import{i as l,n as u,r as d,t as f}from"./DismissableBanner.component-Bp-Xqu4T.js";import{C as p,v as m}from"./helpers-DST35PLU.js";var h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),o(),t(),l(),c(),p(),h=i(),a(),{fn:g}=__STORYBOOK_MODULE_TEST__,_=s.meta({title:`Feedback/Messages/DismissableBanner`,component:f,parameters:{cssprops:{banner:r}},argTypes:{...m,variant:{control:`select`,options:[`info`,`warning`,`success`,`error`]},iconVariant:{control:`select`,options:[`default`,`outlined`,`round`,`sharp`,`two-tone`]}}}),v=_.story({args:{children:`Notification Settings Saved`,variant:`info`,icon:`info`,onDismiss:g()}}),y=_.story({render:e=>(0,h.jsx)(u,{...e}),args:{children:`Something went wrong`}}),b=_.story({render:e=>(0,h.jsx)(d,{...e}),args:{children:`Something went wrong`}}),x=[`Info`,`Error`,`Warning`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Notification Settings Saved",
    variant: "info",
    icon: "info",
    onDismiss: fn(),
  },
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (props) => <ErrorBanner {...props} />,
  args: {
    children: "Something went wrong",
  },
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (props) => <WarningBanner {...props} />,
  args: {
    children: "Something went wrong",
  },
})`,...b.input.parameters?.docs?.source}}}})))()}S();export{y as Error,v as Info,b as Warning,x as __namedExportsOrder};