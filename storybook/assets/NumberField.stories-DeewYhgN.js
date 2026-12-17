import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Rt as t,St as n,n as r,r as i}from"./iframe-DXHPnTil.js";import{n as a,t as o}from"./NumberField.component-DcJfLZw9.js";import{n as s,t as c}from"./Group.component-CVtgFlny.js";import{n as l,t as u}from"./Label.component-gWDy5FoX.js";import{n as d,t as f}from"./Message.component-CR-KQ3zK.js";import{n as p,t as m}from"./ErrorMessage.component-DCcW-3Vl.js";import{n as h,t as g}from"./Input.component-CUzIANPn.js";var _,v,y,b,x,S,C,w;function T(){return(T=e((()=>{r(),t(),a(),l(),d(),h(),p(),s(),_=n(),v=i.meta({title:`Fields/NumberField`,component:o,parameters:{layout:`centered`},argTypes:{size:{table:{defaultValue:{summary:`"medium"`}}},onChange:{action:`onChange`,description:`Handler called when the numeric value changes`,table:{category:`Events`}},step:{control:`number`,description:`Amount to increment or decrement by`},formatOptions:{control:`object`,description:`Options for formatting the number`},minValue:{control:`number`,description:`Minimum value allowed`},maxValue:{control:`number`,description:`Maximum value allowed`},defaultValue:{control:`number`,description:`Initial value of the input when uncontrolled`},value:{control:`number`,description:`Value of the input when controlled`}}}),y=v.story({render:e=>(0,_.jsxs)(o,{...e,children:[(0,_.jsx)(u,{children:`Label`}),(0,_.jsx)(f,{children:`Message`}),(0,_.jsxs)(c,{isMerged:!0,children:[(0,_.jsx)(o.DecrementButton,{icon:`remove`}),(0,_.jsx)(g,{}),(0,_.jsx)(o.IncrementButton,{icon:`add`})]}),(0,_.jsx)(m,{children:`Error Message`})]}),args:{size:`large`}}),b=v.story({...y.input,args:{...y.input.args,minValue:0,maxValue:10}}),x=v.story({...y.input,args:{...y.input.args,defaultValue:10,formatOptions:{style:`currency`,currency:`USD`}}}),S=v.story({...y.input,args:{...y.input.args,defaultValue:.5,formatOptions:{style:`percent`}}}),C=v.story({...y.input,args:{...y.input.args,defaultValue:10,formatOptions:{style:`unit`,unit:`mile-per-hour`}}}),w=[`Primary`,`WithBounds`,`FormatAsCurrency`,`FormatAsPercent`,`FormatAsUnit`],y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <NumberField {...args}>
      <Label>Label</Label>
      <Message>Message</Message>
      <Group isMerged>
        <NumberField.DecrementButton icon="remove" />
        <Input />
        <NumberField.IncrementButton icon="add" />
      </Group>
      <ErrorMessage>Error Message</ErrorMessage>
    </NumberField>
  ),
  args: {
    size: "large",
  },
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    minValue: 0,
    maxValue: 10,
  },
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    defaultValue: 10,
    formatOptions: {
      style: "currency",
      currency: "USD",
    },
  },
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    defaultValue: 0.5,
    formatOptions: {
      style: "percent",
    },
  },
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    defaultValue: 10,
    formatOptions: {
      style: "unit",
      unit: "mile-per-hour",
    },
  },
})`,...C.input.parameters?.docs?.source}}}})))()}T();export{x as FormatAsCurrency,S as FormatAsPercent,C as FormatAsUnit,y as Primary,b as WithBounds,w as __namedExportsOrder};