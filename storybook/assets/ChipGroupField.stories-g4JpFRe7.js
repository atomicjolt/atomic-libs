import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,St as n,n as r,r as i,zt as a}from"./iframe-DXHPnTil.js";import{f as o,s}from"./helpers-CEMSm09r.js";import{r as c,t as l}from"./Chip.component-Otci_vDP.js";import{n as u,t as d}from"./Label.component-gWDy5FoX.js";import{n as f,t as p}from"./Message.component-CR-KQ3zK.js";import{n as m,t as h}from"./ErrorMessage.component-DCcW-3Vl.js";import{n as g,t as _}from"./ChipGroupField.component-CmDKlYCP.js";var v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{a(),r(),o(),g(),u(),f(),m(),c(),v=n(),t(),{fn:y}=__STORYBOOK_MODULE_TEST__,b=i.meta({title:`Fields/ChipGroupField`,component:_,parameters:{layout:`centered`},args:{onSelectionChange:y(),children:void 0},argTypes:{...s,size:{table:{defaultValue:{summary:`"medium"`}}},onRemove:{action:`onRemove`,description:`Handler called when a user deletes a chip`,table:{category:`Events`}}}}),x=b.story({render:e=>(0,v.jsxs)(_,{...e,children:[(0,v.jsx)(d,{children:`Label`}),(0,v.jsxs)(_.List,{children:[(0,v.jsx)(l,{id:`news`,children:`News`}),(0,v.jsx)(l,{id:`travel`,children:`Travel`}),(0,v.jsx)(l,{id:`gaming`,children:`Gaming`}),(0,v.jsx)(l,{id:`shopping`,children:`Shopping`})]})]})}),S=b.story({...x.input,args:{onRemove:y()}}),C=b.story({render:e=>(0,v.jsxs)(_,{...e,children:[(0,v.jsx)(d,{children:`Interests`}),(0,v.jsx)(p,{children:`Pick the topics you want to follow`}),(0,v.jsxs)(_.List,{children:[(0,v.jsx)(l,{id:`news`,children:`News`}),(0,v.jsx)(l,{id:`travel`,children:`Travel`}),(0,v.jsx)(l,{id:`gaming`,children:`Gaming`}),(0,v.jsx)(l,{id:`shopping`,children:`Shopping`})]})]}),args:{selectionMode:`multiple`,defaultSelectedKeys:[`news`,`gaming`]}}),w=b.story({render:e=>(0,v.jsxs)(_,{...e,children:[(0,v.jsx)(d,{children:`Interests`}),(0,v.jsxs)(_.List,{children:[(0,v.jsx)(l,{id:`news`,children:`News`}),(0,v.jsx)(l,{id:`travel`,children:`Travel`}),(0,v.jsx)(l,{id:`gaming`,children:`Gaming`}),(0,v.jsx)(l,{id:`shopping`,children:`Shopping`})]}),(0,v.jsx)(h,{children:`Pick at least one topic`})]}),args:{isInvalid:!0}}),T=[`Primary`,`Removable`,`Selectable`,`Invalid`],x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ChipGroupField {...args}>
      <Label>Label</Label>
      <ChipGroupField.List>
        <Chip id="news">News</Chip>
        <Chip id="travel">Travel</Chip>
        <Chip id="gaming">Gaming</Chip>
        <Chip id="shopping">Shopping</Chip>
      </ChipGroupField.List>
    </ChipGroupField>
  ),
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    onRemove: fn(),
  },
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ChipGroupField {...args}>
      <Label>Interests</Label>
      <Message>Pick the topics you want to follow</Message>
      <ChipGroupField.List>
        <Chip id="news">News</Chip>
        <Chip id="travel">Travel</Chip>
        <Chip id="gaming">Gaming</Chip>
        <Chip id="shopping">Shopping</Chip>
      </ChipGroupField.List>
    </ChipGroupField>
  ),
  args: {
    selectionMode: "multiple",
    defaultSelectedKeys: ["news", "gaming"],
  },
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ChipGroupField {...args}>
      <Label>Interests</Label>
      <ChipGroupField.List>
        <Chip id="news">News</Chip>
        <Chip id="travel">Travel</Chip>
        <Chip id="gaming">Gaming</Chip>
        <Chip id="shopping">Shopping</Chip>
      </ChipGroupField.List>
      <ErrorMessage>Pick at least one topic</ErrorMessage>
    </ChipGroupField>
  ),
  args: {
    isInvalid: true,
  },
})`,...w.input.parameters?.docs?.source}}}})))()}E();export{w as Invalid,x as Primary,S as Removable,C as Selectable,T as __namedExportsOrder};