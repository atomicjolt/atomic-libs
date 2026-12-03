import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as t,dt as n,n as r,r as i}from"./iframe-CW8RFhQs.js";import{n as a,t as o}from"./NumberField.component-GprbUwkO.js";import{n as s,t as c}from"./Group.component-C62UcIBS.js";import{n as l,t as u}from"./Label.component-DIeonZbA.js";import{n as d,t as f}from"./Message.component-D6Xg9TR2.js";import{n as p,t as m}from"./ErrorMessage.component-D3UHHlO-.js";import{n as h,t as g}from"./Input.component-DKWta8eo.js";import{C as _,a as v,u as y}from"./helpers-DST35PLU.js";var b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{r(),t(),a(),l(),d(),h(),p(),s(),_(),b=n(),x=i.meta({title:`Fields/NumberField`,component:o,parameters:{layout:`centered`},argTypes:{...v,...y,size:{table:{defaultValue:{summary:`"medium"`}}},onChange:{action:`onChange`,description:`Handler called when the numeric value changes`,table:{category:`Events`}},step:{control:`number`,description:`Amount to increment or decrement by`},formatOptions:{control:`object`,description:`Options for formatting the number`},minValue:{control:`number`,description:`Minimum value allowed`},maxValue:{control:`number`,description:`Maximum value allowed`},defaultValue:{control:`number`,description:`Initial value of the input when uncontrolled`},value:{control:`number`,description:`Value of the input when controlled`}}}),S=x.story({render:e=>(0,b.jsxs)(o,{...e,children:[(0,b.jsx)(u,{children:`Label`}),(0,b.jsx)(f,{children:`Message`}),(0,b.jsxs)(c,{isMerged:!0,children:[(0,b.jsx)(o.DecrementButton,{icon:`remove`}),(0,b.jsx)(g,{}),(0,b.jsx)(o.IncrementButton,{icon:`add`})]}),(0,b.jsx)(m,{children:`Error Message`})]}),args:{size:`large`}}),C=x.story({...S.input,args:{...S.input.args,minValue:0,maxValue:10}}),w=x.story({...S.input,args:{...S.input.args,defaultValue:10,formatOptions:{style:`currency`,currency:`USD`}}}),T=x.story({...S.input,args:{...S.input.args,defaultValue:.5,formatOptions:{style:`percent`}}}),E=x.story({...S.input,args:{...S.input.args,defaultValue:10,formatOptions:{style:`unit`,unit:`mile-per-hour`}}}),D=[`Primary`,`WithBounds`,`FormatAsCurrency`,`FormatAsPercent`,`FormatAsUnit`],S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    minValue: 0,
    maxValue: 10,
  },
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    defaultValue: 10,
    formatOptions: {
      style: "currency",
      currency: "USD",
    },
  },
})`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    defaultValue: 0.5,
    formatOptions: {
      style: "percent",
    },
  },
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    defaultValue: 10,
    formatOptions: {
      style: "unit",
      unit: "mile-per-hour",
    },
  },
})`,...E.input.parameters?.docs?.source}}}})))()}O();export{w as FormatAsCurrency,T as FormatAsPercent,E as FormatAsUnit,S as Primary,C as WithBounds,D as __namedExportsOrder};