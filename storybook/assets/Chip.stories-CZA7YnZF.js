import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{r as t,t as n}from"./Chip.component-Gcs0AaLo.js";import{v as r,w as i}from"./helpers-BGzvtJ43.js";var a,o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{t(),i(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={title:`Content/Chips/Chip`,component:n,parameters:{layout:`centered`},argTypes:{children:{type:`string`},variant:{control:`select`,options:[`default`,`warning`,`success`,`danger`]},onRemove:{description:`Function to call when the chip is removed`,table:{category:`Events`}},onAction:{table:{disable:!0}}}},s={args:{children:`Chip`}},c={args:{...s.args,onRemove:a()}},l={args:{...s.args,variant:`warning`}},u={args:{...s.args,variant:`success`}},d={args:{...s.args,variant:`danger`}},f={args:{...c.args,isDisabled:!0}},p={args:{...s.args,onPress:a()},argTypes:{...r}},m=[`Primary`,`Removable`,`Warning`,`Success`,`Danger`,`Disabled`,`Pressable`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Chip"
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    onRemove: fn()
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "warning"
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "success"
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "danger"
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...Removable.args,
    isDisabled: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    onPress: fn()
  },
  argTypes: {
    ...PressableArgTypes
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{d as Danger,f as Disabled,p as Pressable,s as Primary,c as Removable,u as Success,l as Warning,m as __namedExportsOrder,o as default};