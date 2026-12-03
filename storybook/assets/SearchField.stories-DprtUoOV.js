import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ot as t,dt as n,kt as r,n as i,r as a}from"./iframe-Dr8HJHax.js";import{n as o,t as s}from"./IconButton.component-CjhMHcHi.js";import{n as c,t as l}from"./SearchField.component-CUVWqgL4.js";import{n as u,t as d}from"./Label.component-Coz6t06k.js";import{n as f,t as p}from"./Message.component-56w8HlWG.js";import{n as m,t as h}from"./ErrorMessage.component-CKwf98Ol.js";import{n as g,t as _}from"./Input.component-BTDay9ep.js";import{n as v,t as y}from"./ComboInput.component-uaCbSdu-.js";import{C as b,a as x,u as S,v as C}from"./helpers-Bw3aO825.js";var w,T,E,D,O,k,A;function j(){return(j=e((()=>{t(),i(),c(),u(),f(),g(),m(),v(),o(),b(),w=n(),r(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=a.meta({title:`Fields/SearchField`,component:l,parameters:{layout:`centered`},argTypes:{...x,...S,...C,size:{table:{defaultValue:{summary:`"medium"`}}},defaultValue:{control:`text`,description:`Initial search text (uncontrolled)`},value:{control:`text`,description:`Search text (controlled)`},onChange:{action:`onChange`,description:`Handler that is called when the input value changes`,table:{category:`Events`}},onSubmit:{action:`onSubmit`,description:`Handler that is called when the search is submitted. Either by clicking on a submit button or pressing the Enter key.`,table:{category:`Events`}},onClear:{action:`onClear`,description:`Handler that is called when the field is cleared, with Escape or a clear-slot button.`,table:{category:`Events`}}}}),D=E.story({render:e=>(0,w.jsxs)(l,{...e,children:[(0,w.jsx)(d,{children:`Search`}),(0,w.jsx)(p,{children:`Enter your search terms`}),(0,w.jsx)(_,{}),(0,w.jsx)(h,{children:`Error Message`})]}),args:{size:`large`,onChange:T(),onSubmit:T()}}),O=E.story({render:e=>(0,w.jsxs)(l,{...e,children:[(0,w.jsx)(d,{children:`Search`}),(0,w.jsx)(p,{children:`Enter your search terms`}),(0,w.jsxs)(y,{padding:`both`,children:[(0,w.jsx)(_,{}),(0,w.jsx)(s,{slot:`submit`,icon:`search`,variant:`content`,"aria-label":`search`})]}),(0,w.jsx)(h,{children:`Error Message`})]}),args:{...D.input.args}}),k=E.story({render:e=>(0,w.jsxs)(l,{...e,children:[(0,w.jsx)(d,{children:`Search`}),(0,w.jsx)(p,{children:`Enter your search terms`}),(0,w.jsxs)(y,{padding:`both`,children:[(0,w.jsx)(_,{}),(0,w.jsx)(s,{slot:`clear`,icon:`close`,variant:`content`}),(0,w.jsx)(s,{slot:`submit`,icon:`search`,variant:`content`,"aria-label":`search`})]}),(0,w.jsx)(h,{children:`Error Message`})]}),args:{...D.input.args}}),A=[`Primary`,`WithSubmitButton`,`WithAdditionalAction`],D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...D.input.parameters?.docs?.source}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...O.input.parameters?.docs?.source}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...k.input.parameters?.docs?.source}}}})))()}j();export{D as Primary,k as WithAdditionalAction,O as WithSubmitButton,A as __namedExportsOrder};