import{j as e}from"./iframe-D0sFwd4Q.js";import{d as F,b as j}from"./helpers-DzPrqJf5.js";import{N as n}from"./NumberField.component-B6PWuqVV.js";import{L as E}from"./Label.component-D27nUpTN.js";import{M as O}from"./Message.component-DHu9VfZ5.js";import{G as v}from"./Group.component-Dsh4Hkss.js";import{I as A}from"./Input.component-BexraM6t.js";import{E as P}from"./ErrorMessage.component-Du_z71DU.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-D5sVd7gR.js";import"./useFocusable-ACmZm6Qh.js";import"./useObjectRef-B8wPKGbw.js";import"./SSRProvider-BapxASXZ.js";import"./displayName-CEXLPPBu.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFormReset-BvMsyUND.js";import"./useFormValidationState-BPG-OeRm.js";import"./useFocusWithin-bE1tGCOZ.js";import"./usePress-B1nXpcjU.js";import"./useEvent-DAt_CJk_.js";import"./useTextField-Bve5lzxG.js";import"./useField-B5HMPDi_.js";import"./useLabel-BP6BYAUm.js";import"./useLabels-DkTDneLt.js";import"./useFormValidation-DEEmrAoZ.js";import"./useLocalizedStringFormatter-DZIVTt4G.js";import"./context-AWuOsNBq.js";import"./useNumberFormatter-DNDP1Tds.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-D3IWPaid.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./useRenderProps-BpXcgCx_.js";import"./index-DbsiEl6S.js";import"./BaseButton--MaDCgqN.js";import"./mixins-DOXUOub5.js";import"./index-CVbAdm-P.js";import"./useFocusRing-D4iHP4dN.js";import"./useButton-DAo7xOF7.js";import"./useLink-DAmEzTMr.js";import"./Loading.context-CB0ZnGBr.js";import"./SpinnerLoader.component-CO_9HbZN.js";import"./Loader.component-BgWK-fUp.js";import"./Flex.component-qkjff6QG.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C6ui6b9c.js";import"./Spinner.component-DNru7fmM.js";import"./ProgressCircle.component-Cegrz8g-.js";import"./colors-PU9nFmCW.js";import"./Field.styles-GdYqUbjY.js";import"./Provider-PDbhjlwx.js";import"./IconButton.component-CaM8X-rQ.js";import"./MaterialIcon.component-D5LmHG_A.js";import"./Icons.styles-DO8YejdD.js";import"./Label.context-CnfxrhC7.js";import"./Message.context-Cdkonz1G.js";import"./ErrorMessage.context-BgKAmOe7.js";import"./ComboInput.context-BrsZ5B29.js";import"./Input.context-DT1mUpsd.js";import"./SkeletonLoader.component-0VMIsDgx.js";const Dr={title:"Fields/NumberField",component:n,parameters:{layout:"centered"},argTypes:{...j,...F,onChange:{action:"onChange",description:"Handler called when the numeric value changes",table:{category:"Events"}},step:{control:"number",description:"Amount to increment or decrement by"},formatOptions:{control:"object",description:"Options for formatting the number"},minValue:{control:"number",description:"Minimum value allowed"},maxValue:{control:"number",description:"Maximum value allowed"},defaultValue:{control:"number",description:"Initial value of the input when uncontrolled"},value:{control:"number",description:"Value of the input when controlled"}}},r={args:{size:"large",children:[e.jsx(E,{children:"Label"},"label"),e.jsx(O,{children:"Message"},"message"),e.jsxs(v,{isMerged:!0,children:[e.jsx(n.DecrementButton,{icon:"remove"}),e.jsx(A,{},"input"),e.jsx(n.IncrementButton,{icon:"add"})]},"group"),e.jsx(P,{children:"Error Message"},"error")]}},o={args:{...r.args,minValue:0,maxValue:10}},t={args:{...r.args,defaultValue:10,formatOptions:{style:"currency",currency:"USD"}}},a={args:{...r.args,defaultValue:.5,formatOptions:{style:"percent"}}},s={args:{...r.args,defaultValue:10,formatOptions:{style:"unit",unit:"mile-per-hour"}}},Gr=["Primary","WithBounds","FormatAsCurrency","FormatAsPercent","FormatAsUnit"];var i,m,p;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
