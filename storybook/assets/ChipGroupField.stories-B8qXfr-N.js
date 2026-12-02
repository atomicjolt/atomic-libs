import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-sb4HCJml.js";import{n,t as r}from"./Label.component-DqJSzjok.js";import{n as i,t as a}from"./Message.component-DxVQf5C5.js";import{n as o,t as s}from"./ErrorMessage.component-BEfn1V8s.js";import{r as c,t as l}from"./Chip.component-Gcs0AaLo.js";import{n as u,t as d}from"./ChipGroupField.component-e2XUSoBB.js";import{p as f,w as p}from"./helpers-BGzvtJ43.js";var m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{p(),u(),n(),i(),o(),c(),m=t(),{fn:h}=__STORYBOOK_MODULE_TEST__,g={title:`Fields/ChipGroupField`,component:d,parameters:{layout:`centered`},argTypes:{...f,size:{table:{defaultValue:{summary:`"medium"`}}},onRemove:{action:`onRemove`,description:`Handler called when a user deletes a chip`,table:{category:`Events`}}}},_=(0,m.jsxs)(d.List,{children:[(0,m.jsx)(l,{id:`news`,children:`News`}),(0,m.jsx)(l,{id:`travel`,children:`Travel`}),(0,m.jsx)(l,{id:`gaming`,children:`Gaming`}),(0,m.jsx)(l,{id:`shopping`,children:`Shopping`})]},`list`),v={args:{children:[(0,m.jsx)(r,{children:`Label`},`label`),_]}},y={args:{...v.args,onRemove:h()}},b={args:{selectionMode:`multiple`,defaultSelectedKeys:[`news`,`gaming`],children:[(0,m.jsx)(r,{children:`Interests`},`label`),(0,m.jsx)(a,{children:`Pick the topics you want to follow`},`message`),_]}},x={args:{isInvalid:!0,children:[(0,m.jsx)(r,{children:`Interests`},`label`),_,(0,m.jsx)(s,{children:`Pick at least one topic`},`error`)]}},S=[`Primary`,`Removable`,`Selectable`,`Invalid`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Label key="label">Label</Label>, chips]
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    onRemove: fn()
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: "multiple",
    defaultSelectedKeys: ["news", "gaming"],
    children: [<Label key="label">Interests</Label>, <Message key="message">Pick the topics you want to follow</Message>, chips]
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    isInvalid: true,
    children: [<Label key="label">Interests</Label>, chips, <ErrorMessage key="error">Pick at least one topic</ErrorMessage>]
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as Invalid,v as Primary,y as Removable,b as Selectable,S as __namedExportsOrder,g as default};