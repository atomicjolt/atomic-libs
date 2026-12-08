import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,Vt as n,n as r,r as i}from"./iframe-ByPTNf3W.js";import{r as a,t as o}from"./Chip.component-CeRNrUv6.js";import{C as s,_ as c}from"./helpers-tmyCuEzF.js";var l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{t(),r(),a(),s(),n(),{fn:l}=__STORYBOOK_MODULE_TEST__,u=i.meta({title:`Content/Chips/Chip`,component:o,parameters:{layout:`centered`},argTypes:{children:{type:`string`},variant:{control:`select`,options:[`default`,`warning`,`success`,`danger`]},onRemove:{description:`Function to call when the chip is removed`,table:{category:`Events`}},onAction:{table:{disable:!0}}}}),d=u.story({args:{children:`Chip`}}),f=u.story({args:{...d.input.args,onRemove:l()}}),p=u.story({args:{...d.input.args,variant:`warning`}}),m=u.story({args:{...d.input.args,variant:`success`}}),h=u.story({args:{...d.input.args,variant:`danger`}}),g=u.story({args:{...f.input.args,isDisabled:!0}}),_=u.story({args:{...d.input.args,onPress:l()},argTypes:{...c}}),v=[`Primary`,`Removable`,`Warning`,`Success`,`Danger`,`Disabled`,`Pressable`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Chip",
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    onRemove: fn(),
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    variant: "warning",
  },
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    variant: "success",
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    variant: "danger",
  },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Removable.input.args,
    isDisabled: true,
  },
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    onPress: fn(),
  },
  argTypes: {
    ...PressableArgTypes,
  },
})`,..._.input.parameters?.docs?.source}}}})))()}y();export{h as Danger,g as Disabled,_ as Pressable,d as Primary,f as Removable,m as Success,p as Warning,v as __namedExportsOrder};