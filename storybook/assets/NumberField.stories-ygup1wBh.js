import{j as e}from"./iframe-Bo9xiwL-.js";import{d as F,b as j}from"./helpers-C4kCQ-u3.js";import{N as n}from"./NumberField.component-BlqIksoV.js";import{L as E}from"./Label.component-BGLzCBRp.js";import{M as O}from"./Message.component-Dh13QLZR.js";import{G as v}from"./Group.component-D57cCLX3.js";import{I as A}from"./Input.component-BeRvCyzN.js";import{E as P}from"./ErrorMessage.component-weib-r9d.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-C9Ob6ciQ.js";import"./useFocusable-DgXTnOD6.js";import"./useObjectRef-DiUC--kx.js";import"./SSRProvider-eu_FXDRm.js";import"./displayName-CEXLPPBu.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFormReset-Q-bRZBJ6.js";import"./useFormValidationState-CLVGCD1-.js";import"./useFocusWithin-CjccIMhh.js";import"./usePress-DRtqilon.js";import"./useEvent-ClQgNHFx.js";import"./useTextField-CQ8NgYi8.js";import"./useField-SfFFnUxJ.js";import"./useLabel-CFEzDy-f.js";import"./useLabels-UgNW6Qir.js";import"./useFormValidation-jEfbY4dS.js";import"./useLocalizedStringFormatter-BjNPL43o.js";import"./context-Bv5OJANc.js";import"./useNumberFormatter-Bv5cI3Hx.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-D97Di1PG.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./useRenderProps-BnlTWYGw.js";import"./index-B_9Z6Wt9.js";import"./BaseButton-DMq3r57k.js";import"./mixins-CHsKzAQl.js";import"./index-CqrU4GCL.js";import"./useFocusRing-aqU-DO8j.js";import"./useButton-DXLq_q2O.js";import"./useLink-B405196K.js";import"./Loading.context-9rk1PD52.js";import"./SpinnerLoader.component-DMevpmd9.js";import"./Spinner.component-Cz9Dkhn1.js";import"./ProgressCircle.component-iLrzvzYu.js";import"./colors-PU9nFmCW.js";import"./Loader.component-CZAx7Zis.js";import"./Flex.component-B_mOAHkw.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C4JLrpVy.js";import"./Field.styles-C5bpNeyC.js";import"./Provider-CbXv9H5K.js";import"./IconButton.component-VFNqY6e1.js";import"./MaterialIcon.component-CCYJj4ZX.js";import"./Icons.styles-BvoOCAlB.js";import"./Label.context-DUudNa37.js";import"./Message.context-BKN4OQi9.js";import"./ErrorMessage.context-CzYFuD4E.js";import"./ComboInput.context-D9fESPdS.js";import"./Input.context-CnXCntrJ.js";import"./SkeletonLoader.component-BmH0ZJBy.js";const Dr={title:"Fields/NumberField",component:n,parameters:{layout:"centered"},argTypes:{...j,...F,onChange:{action:"onChange",description:"Handler called when the numeric value changes",table:{category:"Events"}},step:{control:"number",description:"Amount to increment or decrement by"},formatOptions:{control:"object",description:"Options for formatting the number"},minValue:{control:"number",description:"Minimum value allowed"},maxValue:{control:"number",description:"Maximum value allowed"},defaultValue:{control:"number",description:"Initial value of the input when uncontrolled"},value:{control:"number",description:"Value of the input when controlled"}}},r={args:{size:"large",children:[e.jsx(E,{children:"Label"},"label"),e.jsx(O,{children:"Message"},"message"),e.jsxs(v,{isMerged:!0,children:[e.jsx(n.DecrementButton,{icon:"remove"}),e.jsx(A,{},"input"),e.jsx(n.IncrementButton,{icon:"add"})]},"group"),e.jsx(P,{children:"Error Message"},"error")]}},o={args:{...r.args,minValue:0,maxValue:10}},t={args:{...r.args,defaultValue:10,formatOptions:{style:"currency",currency:"USD"}}},a={args:{...r.args,defaultValue:.5,formatOptions:{style:"percent"}}},s={args:{...r.args,defaultValue:10,formatOptions:{style:"unit",unit:"mile-per-hour"}}},Gr=["Primary","WithBounds","FormatAsCurrency","FormatAsPercent","FormatAsUnit"];var i,m,p;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    size: "large",
    children: [<Label key="label">Label</Label>, <Message key="message">Message</Message>, <Group isMerged key="group">
        <NumberField.DecrementButton icon="remove" />
        <Input key="input" />
        <NumberField.IncrementButton icon="add" />
      </Group>, <ErrorMessage key="error">Error Message</ErrorMessage>]
  }
}`,...(p=(m=r.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var c,u,l;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    minValue: 0,
    maxValue: 10
  }
}`,...(l=(u=o.parameters)==null?void 0:u.docs)==null?void 0:l.source}}};var d,g,y;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultValue: 10,
    formatOptions: {
      style: "currency",
      currency: "USD"
    }
  }
}`,...(y=(g=t.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var f,b,h;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultValue: 0.5,
    formatOptions: {
      style: "percent"
    }
  }
}`,...(h=(b=a.parameters)==null?void 0:b.docs)==null?void 0:h.source}}};var x,M,V;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultValue: 10,
    formatOptions: {
      style: "unit",
      unit: "mile-per-hour"
    }
  }
}`,...(V=(M=s.parameters)==null?void 0:M.docs)==null?void 0:V.source}}};export{t as FormatAsCurrency,a as FormatAsPercent,s as FormatAsUnit,r as Primary,o as WithBounds,Gr as __namedExportsOrder,Dr as default};
