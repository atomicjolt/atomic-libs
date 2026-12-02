import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{a as t,f as n,kt as r,lt as i}from"./iframe-sb4HCJml.js";import{i as a,n as o,r as s,t as c}from"./DismissableBanner.component-BiNTpUC0.js";import{w as l,y as u}from"./helpers-BGzvtJ43.js";var d,f,p,m,h,g,_;function v(){return(v=e((()=>{r(),a(),n(),l(),d=i(),{fn:f}=__STORYBOOK_MODULE_TEST__,p={title:`Feedback/Messages/DismissableBanner`,component:c,parameters:{cssprops:{banner:t}},argTypes:{...u,variant:{control:`select`,options:[`info`,`warning`,`success`,`error`]},iconVariant:{control:`select`,options:[`default`,`outlined`,`round`,`sharp`,`two-tone`]}}},m={args:{children:`Notification Settings Saved`,variant:`info`,icon:`info`,onDismiss:f()}},h={render:e=>(0,d.jsx)(o,{...e}),args:{children:`Something went wrong`}},g={render:e=>(0,d.jsx)(s,{...e}),args:{children:`Something went wrong`}},_=[`Info`,`Error`,`Warning`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Notification Settings Saved",
    variant: "info",
    icon: "info",
    onDismiss: fn()
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: props => <ErrorBanner {...props} />,
  args: {
    children: "Something went wrong"
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: props => <WarningBanner {...props} />,
  args: {
    children: "Something went wrong"
  }
}`,...g.parameters?.docs?.source}}}})))()}v();export{h as Error,m as Info,g as Warning,_ as __namedExportsOrder,p as default};