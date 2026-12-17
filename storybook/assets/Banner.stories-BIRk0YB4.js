import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{S as t,St as n,h as r,n as i,r as a}from"./iframe-DXHPnTil.js";import{n as o,t as s}from"./Banner.component-CQGneCf1.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{i(),o(),t(),c=n(),l=a.meta({title:`Feedback/Messages/Banner`,component:s,subcomponents:{"Banner.Content":s.Content,"Banner.Icon":s.Icon,"Banner.IconButton":s.IconButton,"Banner.Button":s.Button},parameters:{cssprops:{banner:r}},argTypes:{variant:{control:`select`,options:[`info`,`error`,`success`,`warning`]}}}),u=l.story({args:{variant:`info`,children:(0,c.jsx)(s.Content,{$ml:`2`,children:`This is a banner`})}}),d=l.story({render:e=>(0,c.jsxs)(s,{...e,children:[(0,c.jsx)(s.Icon,{icon:`info`}),(0,c.jsx)(s.Content,{children:`This is a banner`})]}),args:{variant:`info`}}),f=l.story({render:e=>(0,c.jsxs)(s,{...e,children:[(0,c.jsx)(s.Icon,{icon:`info`}),(0,c.jsx)(s.Content,{children:`This is a banner`}),(0,c.jsx)(s.IconButton,{icon:`close`})]}),args:{variant:`info`}}),p=l.story({render:e=>(0,c.jsxs)(s,{...e,children:[(0,c.jsx)(s.Icon,{icon:`info`}),(0,c.jsx)(s.Content,{children:`This is a banner`}),(0,c.jsx)(s.Button,{children:`Click Me`})]}),args:{variant:`info`}}),m=[`Primary`,`WithIcon`,`WithIconButton`,`WithButton`],u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    variant: "info",
    children: <Banner.Content $ml="2">This is a banner</Banner.Content>,
  },
})`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Banner {...args}>
      <Banner.Icon icon="info" />
      <Banner.Content>This is a banner</Banner.Content>
    </Banner>
  ),
  args: {
    variant: "info",
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Banner {...args}>
      <Banner.Icon icon="info" />
      <Banner.Content>This is a banner</Banner.Content>
      <Banner.IconButton icon="close" />
    </Banner>
  ),
  args: {
    variant: "info",
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Banner {...args}>
      <Banner.Icon icon="info" />
      <Banner.Content>This is a banner</Banner.Content>
      <Banner.Button>Click Me</Banner.Button>
    </Banner>
  ),
  args: {
    variant: "info",
  },
})`,...p.input.parameters?.docs?.source}}}})))()}h();export{u as Primary,p as WithButton,d as WithIcon,f as WithIconButton,m as __namedExportsOrder};