import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,n,r}from"./iframe-ByPTNf3W.js";import{n as i}from"./useRenderFormat-D_4H-BzH.js";import{n as a,t as o}from"./useNumberFormatter-aXg3qD2D.js";function s(e){let t=o(e);return i(t.format.bind(t),e)}function c(){return(c=e((()=>{a()})))()}var l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),c(),l=t(),u=r.meta({title:`Formatting/FormatNumber`,component:s,parameters:{layout:`centered`},decorators:[e=>(0,l.jsx)(`div`,{style:{fontSize:`2rem`,fontFamily:`Arial, sans-serif`},children:(0,l.jsx)(e,{})})],argTypes:{value:{control:`number`},style:{control:`select`,options:[`decimal`,`currency`,`percent`,`unit`]},minimumIntegerDigits:{control:`number`},minimumFractionDigits:{control:`number`},maximumFractionDigits:{control:`number`},minimumSignificantDigits:{control:`number`},maximumSignificantDigits:{control:`number`},useGrouping:{control:`boolean`},notation:{control:`select`,options:[`standard`,`scientific`,`engineering`,`compact`]},compactDisplay:{control:`select`,options:[`short`,`long`]}}}),d=u.story({args:{value:123456.789}}),f=u.story({args:{...d.input.args,value:.1234,style:`percent`}}),p=u.story({args:{...d.input.args,style:`unit`,unit:`meter`,unitDisplay:`long`},argTypes:{unit:{control:`text`},unitDisplay:{control:`select`,options:[`long`,`short`,`narrow`]}}}),m=u.story({args:{...d.input.args,style:`currency`,currency:`USD`,currencyDisplay:`symbol`,currencySign:`standard`},argTypes:{currency:{control:`select`,options:[`USD`,`EUR`,`JPY`,`CNY`]},currencyDisplay:{control:`select`,options:[`symbol`,`narrowSymbol`,`code`,`name`]},currencySign:{control:`select`,options:[`standard`,`accounting`]}}}),h=[`Primary`,`AsPercent`,`AsUnit`,`AsCurrency`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    value: 123456.789,
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    value: 0.1234,
    style: "percent",
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    style: "unit",
    unit: "meter",
    unitDisplay: "long",
  },
  argTypes: {
    unit: {
      control: "text",
    },
    unitDisplay: {
      control: "select",
      options: ["long", "short", "narrow"],
    },
  },
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    style: "currency",
    currency: "USD",
    currencyDisplay: "symbol",
    currencySign: "standard",
  },
  argTypes: {
    currency: {
      control: "select",
      options: ["USD", "EUR", "JPY", "CNY"],
    },
    currencyDisplay: {
      control: "select",
      options: ["symbol", "narrowSymbol", "code", "name"],
    },
    currencySign: {
      control: "select",
      options: ["standard", "accounting"],
    },
  },
})`,...m.input.parameters?.docs?.source}}}})))()}g();export{m as AsCurrency,f as AsPercent,p as AsUnit,d as Primary,h as __namedExportsOrder};