import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ot as t,dt as n,h as r,kt as i,n as a,r as o,v as s}from"./iframe-Dr8HJHax.js";import{r as c,t as l}from"./Chip.component-DarLGFlR.js";import{n as u,t as d}from"./ChipGroup.component-CcNIHJYT.js";import{C as f,c as p,f as m,u as h}from"./helpers-Bw3aO825.js";var g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{t(),a(),u(),f(),s(),c(),g=n(),i(),{fn:_}=__STORYBOOK_MODULE_TEST__,{isReadOnly:v,placeholder:y,...b}=p,x=o.meta({title:`Content/Chips/ChipGroup`,component:d,args:{children:void 0},parameters:{layout:`centered`,cssprops:{chip:r}},argTypes:{...b,...m,...h,children:{control:!1,description:"`Chip` elements to render"},name:{table:{disable:!0}},onRemove:{description:`Function to call when a chip is removed`,table:{category:`Events`}}}}),S=x.story({render:e=>(0,g.jsxs)(d,{...e,children:[(0,g.jsx)(l,{id:`news`,children:`News`}),(0,g.jsx)(l,{id:`travel`,children:`Travel`}),(0,g.jsx)(l,{id:`gaming`,children:`Gaming`}),(0,g.jsx)(l,{id:`shopping`,children:`Shopping`})]}),args:{label:`Chip Group`}}),C=x.story({...S.input,args:{...S.input.args,onRemove:_()}}),w=x.story({...S.input,args:{...S.input.args,selectionMode:`multiple`,defaultSelectedKeys:[`news`,`shopping`]}}),T=x.story({...S.input,args:{...S.input.args,disabledKeys:[`shopping`]}}),E=x.story({...S.input,args:{...S.input.args,labelPlacement:`inline`}}),D=x.story({...S.input,args:{...S.input.args,message:`Pick the topics you're interested in`}}),O=x.story({...S.input,args:{...S.input.args,isInvalid:!0,error:`Pick at least one topic`}}),k=[`Primary`,`RemoveChip`,`MultipleSelection`,`DisabledChips`,`InlineLabel`,`WithMessage`,`WithError`],S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    onRemove: fn(),
  },
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    selectionMode: "multiple",
    defaultSelectedKeys: ["news", "shopping"],
  },
})`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    disabledKeys: ["shopping"],
  },
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    labelPlacement: "inline",
  },
})`,...E.input.parameters?.docs?.source}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    message: "Pick the topics you're interested in",
  },
})`,...D.input.parameters?.docs?.source}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Pick at least one topic",
  },
})`,...O.input.parameters?.docs?.source}}}})))()}A();export{T as DisabledChips,E as InlineLabel,w as MultipleSelection,S as Primary,C as RemoveChip,O as WithError,D as WithMessage,k as __namedExportsOrder};