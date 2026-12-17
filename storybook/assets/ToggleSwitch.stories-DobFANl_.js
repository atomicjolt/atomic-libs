import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{L as t,S as n,n as r,r as i}from"./iframe-DXHPnTil.js";import{n as a,t as o}from"./ToggleSwitch.component-Cr4GtcJO.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{r(),a(),n(),s=i.meta({title:`Inputs/Selection/ToggleSwitch`,component:o,parameters:{layout:`centered`,cssprops:{toggle:t}},argTypes:{children:{control:`text`,description:`Label rendered next to the switch`},onChange:{control:!1,description:`Called with the new selected state when the switch is toggled`,table:{category:`Events`}},defaultSelected:{control:`boolean`,description:`Whether the switch is checked by default for an uncontrolled component`},isSelected:{control:`boolean`,description:`Whether the switch is checked for a controlled component`}}}),c=s.story({args:{children:`Toggle switch`}}),l=s.story({args:{...c.input.args,defaultSelected:!0}}),u=s.story({args:{...c.input.args,isDisabled:!0}}),d=s.story({args:{...c.input.args,childrenPosition:`right`}}),f=s.story({args:{...c.input.args,isLoading:!0,loadingLabel:`Loading`}}),p=[`Primary`,`Selected`,`Disabled`,`ChildrenOnRight`,`Loading`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Toggle switch",
  },
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    defaultSelected: true,
  },
})`,...l.input.parameters?.docs?.source}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isDisabled: true,
  },
})`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    childrenPosition: "right",
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{d as ChildrenOnRight,u as Disabled,f as Loading,c as Primary,l as Selected,p as __namedExportsOrder};