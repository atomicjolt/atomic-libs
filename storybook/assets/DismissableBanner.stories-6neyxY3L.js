import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,S as n,h as r,n as i,r as a,zt as o}from"./iframe-CAYbBX0I.js";import{i as s,t as c}from"./DismissableBanner.component-BPR0_dLc.js";var l,u,d,f,p,m,h;function g(){return(g=e((()=>{o(),i(),s(),n(),t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u=a.meta({title:`Feedback/Messages/DismissableBanner`,component:c,parameters:{cssprops:{banner:r}},argTypes:{variant:{control:`select`,options:[`info`,`warning`,`success`,`error`]},iconVariant:{control:`select`,options:[`default`,`outlined`,`round`,`sharp`,`two-tone`]}}}),d=u.story({args:{children:`Notification Settings Saved`,variant:`info`,icon:`info`,onDismiss:l()}}),f=u.story({args:{children:`Course published`,variant:`success`,icon:`check_circle`,onDismiss:l()}}),p=u.story({args:{children:`Your session expires in 5 minutes`,variant:`warning`,icon:`warning`,onDismiss:l()}}),m=u.story({name:`Error`,args:{children:`Something went wrong`,variant:`error`,icon:`error`,onDismiss:l()}}),h=[`Info`,`Success`,`Warning`,`ErrorState`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Notification Settings Saved",
    variant: "info",
    icon: "info",
    onDismiss: fn(),
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Course published",
    variant: "success",
    icon: "check_circle",
    onDismiss: fn(),
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Your session expires in 5 minutes",
    variant: "warning",
    icon: "warning",
    onDismiss: fn(),
  },
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Error",
  args: {
    children: "Something went wrong",
    variant: "error",
    icon: "error",
    onDismiss: fn(),
  },
})`,...m.input.parameters?.docs?.source},description:{story:"For errors and warnings, `ErrorBanner` and `WarningBanner` set the variant\nand icon for you.",...m.input.parameters?.docs?.description}}}})))()}g();export{m as ErrorState,d as Info,f as Success,p as Warning,h as __namedExportsOrder};