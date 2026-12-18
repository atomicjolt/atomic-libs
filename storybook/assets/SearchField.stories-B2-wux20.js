import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,St as n,n as r,r as i,zt as a}from"./iframe-CAYbBX0I.js";import{n as o,t as s}from"./IconButton.component-It0AyXck.js";import{n as c,t as l}from"./SearchField.component-BsrL1Nl5.js";import{n as u,t as d}from"./Label.component-D0eJvwij.js";import{n as f,t as p}from"./Message.component-CxMHfO0a.js";import{n as m,t as h}from"./ErrorMessage.component-_o0d6Jyy.js";import{n as g,t as _}from"./Input.component-DmMPqJtY.js";import{n as v,t as y}from"./ComboInput.component-DA-tbTKX.js";var b,x,S,C,w,T,E;function D(){return(D=e((()=>{a(),r(),c(),u(),f(),g(),m(),v(),o(),b=n(),t(),{fn:x}=__STORYBOOK_MODULE_TEST__,S=i.meta({title:`Fields/SearchField`,component:l,parameters:{layout:`centered`},argTypes:{size:{table:{defaultValue:{summary:`"medium"`}}},defaultValue:{control:`text`,description:`Initial search text (uncontrolled)`},value:{control:`text`,description:`Search text (controlled)`},onChange:{action:`onChange`,description:`Handler that is called when the input value changes`,table:{category:`Events`}},onSubmit:{action:`onSubmit`,description:`Handler that is called when the search is submitted. Either by clicking on a submit button or pressing the Enter key.`,table:{category:`Events`}},onClear:{action:`onClear`,description:`Handler that is called when the field is cleared, with Escape or a clear-slot button.`,table:{category:`Events`}}}}),C=S.story({render:e=>(0,b.jsxs)(l,{...e,children:[(0,b.jsx)(d,{children:`Search`}),(0,b.jsx)(p,{children:`Enter your search terms`}),(0,b.jsx)(_,{}),(0,b.jsx)(h,{children:`Error Message`})]}),args:{size:`large`,onChange:x(),onSubmit:x()}}),w=S.story({render:e=>(0,b.jsxs)(l,{...e,children:[(0,b.jsx)(d,{children:`Search`}),(0,b.jsx)(p,{children:`Enter your search terms`}),(0,b.jsxs)(y,{padding:`both`,children:[(0,b.jsx)(_,{}),(0,b.jsx)(s,{slot:`submit`,icon:`search`,variant:`content`,"aria-label":`search`})]}),(0,b.jsx)(h,{children:`Error Message`})]}),args:{...C.input.args}}),T=S.story({render:e=>(0,b.jsxs)(l,{...e,children:[(0,b.jsx)(d,{children:`Search`}),(0,b.jsx)(p,{children:`Enter your search terms`}),(0,b.jsxs)(y,{padding:`both`,children:[(0,b.jsx)(_,{}),(0,b.jsx)(s,{slot:`clear`,icon:`close`,variant:`content`}),(0,b.jsx)(s,{slot:`submit`,icon:`search`,variant:`content`,"aria-label":`search`})]}),(0,b.jsx)(h,{children:`Error Message`})]}),args:{...C.input.args}}),E=[`Primary`,`WithSubmitButton`,`WithAdditionalAction`],C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <SearchField {...args}>
      <Label>Search</Label>
      <Message>Enter your search terms</Message>
      <Input />
      <ErrorMessage>Error Message</ErrorMessage>
    </SearchField>
  ),
  args: {
    size: "large",
    onChange: fn(),
    onSubmit: fn(),
  },
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <SearchField {...args}>
      <Label>Search</Label>
      <Message>Enter your search terms</Message>
      <ComboInput padding="both">
        <Input />
        <IconButton
          slot="submit"
          icon="search"
          variant="content"
          aria-label="search"
        />
      </ComboInput>
      <ErrorMessage>Error Message</ErrorMessage>
    </SearchField>
  ),
  args: {
    ...Primary.input.args,
  },
})`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <SearchField {...args}>
      <Label>Search</Label>
      <Message>Enter your search terms</Message>
      <ComboInput padding="both">
        <Input />
        <IconButton slot="clear" icon="close" variant="content" />
        <IconButton
          slot="submit"
          icon="search"
          variant="content"
          aria-label="search"
        />
      </ComboInput>
      <ErrorMessage>Error Message</ErrorMessage>
    </SearchField>
  ),
  args: {
    ...Primary.input.args,
  },
})`,...T.input.parameters?.docs?.source}}}})))()}D();export{C as Primary,T as WithAdditionalAction,w as WithSubmitButton,E as __namedExportsOrder};