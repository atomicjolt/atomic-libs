import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,Ct as n,Vt as r,n as i,r as a}from"./iframe-ByPTNf3W.js";import{n as o,t as s}from"./Label.component-Dt1lUqz6.js";import{n as c,t as l}from"./Message.component-BDh3tx5F.js";import{n as u,t as d}from"./ErrorMessage.component-NGnIbKYx.js";import{r as f,t as p}from"./Chip.component-CeRNrUv6.js";import{n as m,t as h}from"./ChipGroupField.component-DYISeNiw.js";import{C as g,f as _}from"./helpers-tmyCuEzF.js";var v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{t(),i(),g(),m(),o(),c(),u(),f(),v=n(),r(),{fn:y}=__STORYBOOK_MODULE_TEST__,b=a.meta({title:`Fields/ChipGroupField`,component:h,parameters:{layout:`centered`},args:{children:void 0},argTypes:{..._,size:{table:{defaultValue:{summary:`"medium"`}}},onRemove:{action:`onRemove`,description:`Handler called when a user deletes a chip`,table:{category:`Events`}}}}),x=b.story({render:e=>(0,v.jsxs)(h,{...e,children:[(0,v.jsx)(s,{children:`Label`}),(0,v.jsxs)(h.List,{children:[(0,v.jsx)(p,{id:`news`,children:`News`}),(0,v.jsx)(p,{id:`travel`,children:`Travel`}),(0,v.jsx)(p,{id:`gaming`,children:`Gaming`}),(0,v.jsx)(p,{id:`shopping`,children:`Shopping`})]})]})}),S=b.story({...x.input,args:{onRemove:y()}}),C=b.story({render:e=>(0,v.jsxs)(h,{...e,children:[(0,v.jsx)(s,{children:`Interests`}),(0,v.jsx)(l,{children:`Pick the topics you want to follow`}),(0,v.jsxs)(h.List,{children:[(0,v.jsx)(p,{id:`news`,children:`News`}),(0,v.jsx)(p,{id:`travel`,children:`Travel`}),(0,v.jsx)(p,{id:`gaming`,children:`Gaming`}),(0,v.jsx)(p,{id:`shopping`,children:`Shopping`})]})]}),args:{selectionMode:`multiple`,defaultSelectedKeys:[`news`,`gaming`]}}),w=b.story({render:e=>(0,v.jsxs)(h,{...e,children:[(0,v.jsx)(s,{children:`Interests`}),(0,v.jsxs)(h.List,{children:[(0,v.jsx)(p,{id:`news`,children:`News`}),(0,v.jsx)(p,{id:`travel`,children:`Travel`}),(0,v.jsx)(p,{id:`gaming`,children:`Gaming`}),(0,v.jsx)(p,{id:`shopping`,children:`Shopping`})]}),(0,v.jsx)(d,{children:`Pick at least one topic`})]}),args:{isInvalid:!0}}),T=[`Primary`,`Removable`,`Selectable`,`Invalid`],x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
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