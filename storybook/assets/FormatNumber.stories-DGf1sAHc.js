import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-CiBAhhf8.js";import{n}from"./useRenderFormat-D_4H-BzH.js";import{n as r,t as i}from"./useNumberFormatter-CRGP2oJN.js";function a(e){let t=i(e);return n(t.format.bind(t),e)}function o(){return(o=e((()=>{r();try{a.displayName=`FormatNumber`,a.__docgenInfo={description:`Language-sensitive number formatting, using the current locale.
Accepts the \`Intl.NumberFormat\` options as props.

[MDN Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)`,displayName:`FormatNumber`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Format/FormatNumber/FormatNumber.component.tsx`,methods:[],props:{value:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/Format.types.ts`,name:`FormatterProps`}],description:"The value to format. When `null` or `undefined`, `fallback` is rendered instead.",name:`value`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/Format.types.ts`,name:`FormatterProps`},required:!1,tags:{},type:{name:`number | bigint | null`}},children:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/Format.types.ts`,name:`FormatterProps`}],description:`Render function that receives the formatted value. By default the formatted value is rendered as text.`,name:`children`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/Format.types.ts`,name:`FormatterProps`},required:!1,tags:{},type:{name:`FormatterChildren<string>`}},fallback:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/Format.types.ts`,name:`FormatterProps`}],description:"Rendered when `value` is `null` or `undefined`.",name:`fallback`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Format/Format.types.ts`,name:`FormatterProps`},required:!1,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}})))()}var s,c,l,u,d,f,p;function m(){return(m=e((()=>{o(),s=t(),c={title:`Formatting/FormatNumber`,component:a,parameters:{layout:`centered`},decorators:[e=>(0,s.jsx)(`div`,{style:{fontSize:`2rem`,fontFamily:`Arial, sans-serif`},children:(0,s.jsx)(e,{})})],argTypes:{value:{control:`number`},style:{control:`select`,options:[`decimal`,`currency`,`percent`,`unit`]},minimumIntegerDigits:{control:`number`},minimumFractionDigits:{control:`number`},maximumFractionDigits:{control:`number`},minimumSignificantDigits:{control:`number`},maximumSignificantDigits:{control:`number`},useGrouping:{control:`boolean`},notation:{control:`select`,options:[`standard`,`scientific`,`engineering`,`compact`]},compactDisplay:{control:`select`,options:[`short`,`long`]}}},l={args:{value:123456.789}},u={args:{...l.args,value:.1234,style:`percent`}},d={args:{...l.args,style:`unit`,unit:`meter`,unitDisplay:`long`},argTypes:{unit:{control:`text`},unitDisplay:{control:`select`,options:[`long`,`short`,`narrow`]}}},f={args:{...l.args,style:`currency`,currency:`USD`,currencyDisplay:`symbol`,currencySign:`standard`},argTypes:{currency:{control:`select`,options:[`USD`,`EUR`,`JPY`,`CNY`]},currencyDisplay:{control:`select`,options:[`symbol`,`narrowSymbol`,`code`,`name`]},currencySign:{control:`select`,options:[`standard`,`accounting`]}}},p=[`Primary`,`AsPercent`,`AsUnit`,`AsCurrency`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    value: 123456.789
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    value: 0.1234,
    style: "percent"
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    style: "unit",
    unit: "meter",
    unitDisplay: "long"
  },
  argTypes: {
    unit: {
      control: "text"
    },
    unitDisplay: {
      control: "select",
      options: ["long", "short", "narrow"]
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    style: "currency",
    currency: "USD",
    currencyDisplay: "symbol",
    currencySign: "standard"
  },
  argTypes: {
    currency: {
      control: "select",
      options: ["USD", "EUR", "JPY", "CNY"]
    },
    currencyDisplay: {
      control: "select",
      options: ["symbol", "narrowSymbol", "code", "name"]
    },
    currencySign: {
      control: "select",
      options: ["standard", "accounting"]
    }
  }
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as AsCurrency,u as AsPercent,d as AsUnit,l as Primary,p as __namedExportsOrder,c as default};