import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-D2iqttqn.js";import{n,t as r}from"./IconButton.component-CVpV3XYc.js";import{n as i,t as a}from"./SearchField.component-BdvfISiS.js";import{n as o,t as s}from"./Label.component-DRY95s-c.js";import{n as c,t as l}from"./Message.component-ClrbmHG0.js";import{n as u,t as d}from"./ErrorMessage.component-CkRqwFyp.js";import{n as f,t as p}from"./Input.component-Bq9OU08l.js";import{n as m,t as h}from"./ComboInput.component-BsG9AWca.js";import{a as g,u as _,w as v,y}from"./helpers-wzDJOMcT.js";var b,x,S,C,w,T,E;function D(){return(D=e((()=>{i(),o(),c(),f(),u(),m(),n(),v(),b=t(),{fn:x}=__STORYBOOK_MODULE_TEST__,S={title:`Fields/SearchField`,component:a,parameters:{layout:`centered`},argTypes:{...g,..._,...y,size:{table:{defaultValue:{summary:`"medium"`}}},defaultValue:{control:`text`,description:`Initial search text (uncontrolled)`},value:{control:`text`,description:`Search text (controlled)`},onChange:{action:`onChange`,description:`Handler that is called when the input value changes`,table:{category:`Events`}},onSubmit:{action:`onSubmit`,description:`Handler that is called when the search is submitted. Either by clicking on a submit button or pressing the Enter key.`,table:{category:`Events`}},onClear:{action:`onClear`,description:`Handler that is called when the field is cleared, with Escape or a clear-slot button.`,table:{category:`Events`}}}},C={args:{size:`large`,onChange:x(),onSubmit:x(),children:[(0,b.jsx)(s,{children:`Search`},`label`),(0,b.jsx)(l,{children:`Enter your search terms`},`message`),(0,b.jsx)(p,{},`input`),(0,b.jsx)(d,{children:`Error Message`},`error`)]}},w={args:{...C.args,children:[(0,b.jsx)(s,{children:`Search`},`label`),(0,b.jsx)(l,{children:`Enter your search terms`},`message`),(0,b.jsxs)(h,{padding:`both`,children:[(0,b.jsx)(p,{},`input`),(0,b.jsx)(r,{slot:`submit`,icon:`search`,variant:`content`,"aria-label":`search`},`button`)]},`combo`),(0,b.jsx)(d,{children:`Error Message`},`error`)]}},T={args:{...C.args,children:[(0,b.jsx)(s,{children:`Search`},`label`),(0,b.jsx)(l,{children:`Enter your search terms`},`message`),(0,b.jsxs)(h,{padding:`both`,children:[(0,b.jsx)(p,{},`input`),(0,b.jsx)(r,{slot:`clear`,icon:`close`,variant:`content`},`clear-button`),(0,b.jsx)(r,{slot:`submit`,icon:`search`,variant:`content`,"aria-label":`search`},`button`)]},`combo`),(0,b.jsx)(d,{children:`Error Message`},`error`)]}},E=[`Primary`,`WithSubmitButton`,`WithAdditionalAction`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    size: "large",
    onChange: fn(),
    onSubmit: fn(),
    children: [<Label key="label">Search</Label>, <Message key="message">Enter your search terms</Message>, <Input key="input" />, <ErrorMessage key="error">Error Message</ErrorMessage>]
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: [<Label key="label">Search</Label>, <Message key="message">Enter your search terms</Message>, <ComboInput key="combo" padding="both">
        <Input key="input" />
        <IconButton slot="submit" key="button" icon="search" variant="content" aria-label="search" />
      </ComboInput>, <ErrorMessage key="error">Error Message</ErrorMessage>]
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: [<Label key="label">Search</Label>, <Message key="message">Enter your search terms</Message>, <ComboInput key="combo" padding="both">
        <Input key="input" />
        <IconButton slot="clear" key="clear-button" icon="close" variant="content" />
        <IconButton slot="submit" key="button" icon="search" variant="content" aria-label="search" />
      </ComboInput>, <ErrorMessage key="error">Error Message</ErrorMessage>]
  }
}`,...T.parameters?.docs?.source}}}})))()}D();export{C as Primary,T as WithAdditionalAction,w as WithSubmitButton,E as __namedExportsOrder,S as default};