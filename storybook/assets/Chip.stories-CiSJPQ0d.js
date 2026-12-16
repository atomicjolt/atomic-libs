import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,n,r,zt as i}from"./iframe-DUNBFU4O.js";import{r as a,t as o}from"./Chip.component-D8T58Us_.js";var s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{i(),n(),a(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c=r.meta({title:`Content/Chips/Chip`,component:o,parameters:{layout:`centered`},argTypes:{children:{type:`string`},variant:{control:`select`,options:[`default`,`warning`,`success`,`danger`]},onRemove:{description:`Function to call when the chip is removed`,table:{category:`Events`}},onAction:{table:{disable:!0}}}}),l=c.story({args:{children:`Chip`}}),u=c.story({args:{...l.input.args,onRemove:s()}}),d=c.story({args:{...l.input.args,variant:`warning`}}),f=c.story({args:{...l.input.args,variant:`success`}}),p=c.story({args:{...l.input.args,variant:`danger`}}),m=c.story({args:{...u.input.args,isDisabled:!0}}),h=c.story({args:{...l.input.args,onPress:s()}}),g=[`Primary`,`Removable`,`Warning`,`Success`,`Danger`,`Disabled`,`Pressable`],l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Chip",
  },
})`,...l.input.parameters?.docs?.source}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    onRemove: fn(),
  },
})`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    variant: "warning",
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    variant: "success",
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    variant: "danger",
  },
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Removable.input.args,
    isDisabled: true,
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    onPress: fn(),
  },
})`,...h.input.parameters?.docs?.source}}}})))()}_();export{p as Danger,m as Disabled,h as Pressable,l as Primary,u as Removable,f as Success,d as Warning,g as __namedExportsOrder};