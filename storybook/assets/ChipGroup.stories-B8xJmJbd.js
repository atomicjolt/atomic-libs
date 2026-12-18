import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,S as n,St as r,n as i,r as a,y as o,zt as s}from"./iframe-CAYbBX0I.js";import{f as c,s as l}from"./helpers-CEMSm09r.js";import{r as u,t as d}from"./Chip.component-CZsbNwFB.js";import{n as f,t as p}from"./ChipGroup.component-wH0EkO1x.js";var m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{s(),i(),f(),c(),n(),u(),m=r(),t(),{fn:h}=__STORYBOOK_MODULE_TEST__,g=a.meta({title:`Content/Chips/ChipGroup`,component:p,args:{onSelectionChange:h(),children:void 0},parameters:{layout:`centered`,cssprops:{chip:o}},argTypes:{...l,children:{control:!1,description:"`Chip` elements to render"},name:{table:{disable:!0}},onRemove:{description:`Function to call when a chip is removed`,table:{category:`Events`}}}}),_=g.story({render:e=>(0,m.jsxs)(p,{...e,children:[(0,m.jsx)(d,{id:`news`,children:`News`}),(0,m.jsx)(d,{id:`travel`,children:`Travel`}),(0,m.jsx)(d,{id:`gaming`,children:`Gaming`}),(0,m.jsx)(d,{id:`shopping`,children:`Shopping`})]}),args:{label:`Chip Group`}}),v=g.story({..._.input,args:{..._.input.args,onRemove:h()}}),y=g.story({..._.input,args:{..._.input.args,selectionMode:`multiple`,defaultSelectedKeys:[`news`,`shopping`]}}),b=g.story({..._.input,args:{..._.input.args,disabledKeys:[`shopping`]}}),x=g.story({..._.input,args:{..._.input.args,labelPlacement:`inline`}}),S=g.story({..._.input,args:{..._.input.args,message:`Pick the topics you're interested in`}}),C=g.story({..._.input,args:{..._.input.args,isInvalid:!0,error:`Pick at least one topic`}}),w=[`Primary`,`RemoveChip`,`MultipleSelection`,`DisabledChips`,`InlineLabel`,`WithMessage`,`WithError`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ChipGroup {...args}>
      <Chip id="news">News</Chip>
      <Chip id="travel">Travel</Chip>
      <Chip id="gaming">Gaming</Chip>
      <Chip id="shopping">Shopping</Chip>
    </ChipGroup>
  ),
  args: {
    label: "Chip Group",
  },
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    onRemove: fn(),
  },
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    selectionMode: "multiple",
    defaultSelectedKeys: ["news", "shopping"],
  },
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    disabledKeys: ["shopping"],
  },
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    labelPlacement: "inline",
  },
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    message: "Pick the topics you're interested in",
  },
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Pick at least one topic",
  },
})`,...C.input.parameters?.docs?.source}}}})))()}T();export{b as DisabledChips,x as InlineLabel,y as MultipleSelection,_ as Primary,v as RemoveChip,C as WithError,S as WithMessage,w as __namedExportsOrder};