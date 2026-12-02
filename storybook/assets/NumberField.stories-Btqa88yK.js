import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{kt as t,lt as n}from"./iframe-sb4HCJml.js";import{n as r,t as i}from"./NumberField.component-BCfzGcev.js";import{n as a,t as o}from"./Group.component-s_Oj3Oer.js";import{n as s,t as c}from"./Label.component-DqJSzjok.js";import{n as l,t as u}from"./Message.component-DxVQf5C5.js";import{n as d,t as f}from"./ErrorMessage.component-BEfn1V8s.js";import{n as p,t as m}from"./Input.component-Db_UIVAk.js";import{a as h,u as g,w as _}from"./helpers-BGzvtJ43.js";var v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{t(),r(),s(),l(),p(),d(),a(),_(),v=n(),y={title:`Fields/NumberField`,component:i,parameters:{layout:`centered`},argTypes:{...h,...g,size:{table:{defaultValue:{summary:`"medium"`}}},onChange:{action:`onChange`,description:`Handler called when the numeric value changes`,table:{category:`Events`}},step:{control:`number`,description:`Amount to increment or decrement by`},formatOptions:{control:`object`,description:`Options for formatting the number`},minValue:{control:`number`,description:`Minimum value allowed`},maxValue:{control:`number`,description:`Maximum value allowed`},defaultValue:{control:`number`,description:`Initial value of the input when uncontrolled`},value:{control:`number`,description:`Value of the input when controlled`}}},b={args:{size:`large`,children:[(0,v.jsx)(c,{children:`Label`},`label`),(0,v.jsx)(u,{children:`Message`},`message`),(0,v.jsxs)(o,{isMerged:!0,children:[(0,v.jsx)(i.DecrementButton,{icon:`remove`}),(0,v.jsx)(m,{},`input`),(0,v.jsx)(i.IncrementButton,{icon:`add`})]},`group`),(0,v.jsx)(f,{children:`Error Message`},`error`)]}},x={args:{...b.args,minValue:0,maxValue:10}},S={args:{...b.args,defaultValue:10,formatOptions:{style:`currency`,currency:`USD`}}},C={args:{...b.args,defaultValue:.5,formatOptions:{style:`percent`}}},w={args:{...b.args,defaultValue:10,formatOptions:{style:`unit`,unit:`mile-per-hour`}}},T=[`Primary`,`WithBounds`,`FormatAsCurrency`,`FormatAsPercent`,`FormatAsUnit`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    size: "large",
    children: [<Label key="label">Label</Label>, <Message key="message">Message</Message>, <Group isMerged key="group">
        <NumberField.DecrementButton icon="remove" />
        <Input key="input" />
        <NumberField.IncrementButton icon="add" />
      </Group>, <ErrorMessage key="error">Error Message</ErrorMessage>]
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    minValue: 0,
    maxValue: 10
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultValue: 10,
    formatOptions: {
      style: "currency",
      currency: "USD"
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultValue: 0.5,
    formatOptions: {
      style: "percent"
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultValue: 10,
    formatOptions: {
      style: "unit",
      unit: "mile-per-hour"
    }
  }
}`,...w.parameters?.docs?.source}}}})))()}E();export{S as FormatAsCurrency,C as FormatAsPercent,w as FormatAsUnit,b as Primary,x as WithBounds,T as __namedExportsOrder,y as default};