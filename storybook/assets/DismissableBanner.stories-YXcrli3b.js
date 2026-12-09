import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,S as n,Vt as r,h as i,n as a,r as o}from"./iframe-okUocIUP.js";import{i as s,t as c}from"./DismissableBanner.component-CoglKUIG.js";import{C as l,v as u}from"./helpers-BK-3Suyw.js";var d,f,p,m,h,g,_;function v(){return(v=e((()=>{t(),a(),s(),n(),l(),r(),{fn:d}=__STORYBOOK_MODULE_TEST__,f=o.meta({title:`Feedback/Messages/DismissableBanner`,component:c,parameters:{cssprops:{banner:i}},argTypes:{...u,variant:{control:`select`,options:[`info`,`warning`,`success`,`error`]},iconVariant:{control:`select`,options:[`default`,`outlined`,`round`,`sharp`,`two-tone`]}}}),p=f.story({args:{children:`Notification Settings Saved`,variant:`info`,icon:`info`,onDismiss:d()}}),m=f.story({args:{children:`Course published`,variant:`success`,icon:`check_circle`,onDismiss:d()}}),h=f.story({args:{children:`Your session expires in 5 minutes`,variant:`warning`,icon:`warning`,onDismiss:d()}}),g=f.story({name:`Error`,args:{children:`Something went wrong`,variant:`error`,icon:`error`,onDismiss:d()}}),_=[`Info`,`Success`,`Warning`,`ErrorState`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Notification Settings Saved",
    variant: "info",
    icon: "info",
    onDismiss: fn(),
  },
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Course published",
    variant: "success",
    icon: "check_circle",
    onDismiss: fn(),
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Your session expires in 5 minutes",
    variant: "warning",
    icon: "warning",
    onDismiss: fn(),
  },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Error",
  args: {
    children: "Something went wrong",
    variant: "error",
    icon: "error",
    onDismiss: fn(),
  },
})`,...g.input.parameters?.docs?.source},description:{story:"For errors and warnings, `ErrorBanner` and `WarningBanner` set the variant\nand icon for you.",...g.input.parameters?.docs?.description}}}})))()}v();export{g as ErrorState,p as Info,m as Success,h as Warning,_ as __namedExportsOrder};