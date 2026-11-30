import{j as e}from"./iframe-BmxXzLjA.js";import{d as F,b as j}from"./helpers-bINrIqMt.js";import{N as n}from"./NumberField.component-DSMOOobM.js";import{L as E}from"./Label.component-Dzhie5dO.js";import{M as O}from"./Message.component-C2UYzW3H.js";import{G as v}from"./Group.component-CEx2Dq6n.js";import{I as A}from"./Input.component-BeMy49A2.js";import{E as P}from"./ErrorMessage.component-BdX3QZl9.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-CtVnpjB8.js";import"./useFocusable-Dk29lQ-w.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./displayName-CEXLPPBu.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFormReset-DmGtoM70.js";import"./useFormValidationState-CND9Q5h4.js";import"./useFocusWithin-RYnZiRt7.js";import"./usePress-C4OWLSpL.js";import"./useEvent-B5l1rQIz.js";import"./useTextField-ByTrSx62.js";import"./useField-DR_Z6emy.js";import"./useLabel-BmyKd_4x.js";import"./useLabels-DHXi0b3v.js";import"./useFormValidation-ExLGNcQ_.js";import"./useLocalizedStringFormatter-BVVXrs4I.js";import"./context-BYfezJFk.js";import"./useNumberFormatter-C9pk7dwF.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-D-E7dm27.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./useRenderProps-DfXVZoG_.js";import"./index-SUrrfnhQ.js";import"./BaseButton-c5DGRfG4.js";import"./mixins-Barr6aQo.js";import"./index-DdSpldO2.js";import"./useFocusRing-Dxz801rF.js";import"./useButton-B9gm0zNa.js";import"./useLink-hfX5F6AU.js";import"./Loading.context-XOQ_jTL5.js";import"./SpinnerLoader.component-C3q-Ypbk.js";import"./Loader.component-CCwa-TX9.js";import"./Flex.component-BNRMpBVI.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BD7JNrhN.js";import"./Spinner.component-D91oQfaZ.js";import"./ProgressCircle.component-BkgeZs3a.js";import"./colors-PU9nFmCW.js";import"./Field.styles-B1Ki8z6f.js";import"./Provider-Uyn0DCoq.js";import"./IconButton.component-NC7ePSfZ.js";import"./MaterialIcon.component-Dh0g0baU.js";import"./Icons.styles-5QjWkmnH.js";import"./Label.context-CYg4k1GA.js";import"./Message.context-CrPUzt6h.js";import"./ErrorMessage.context-CtBO6fZA.js";import"./ComboInput.context-Cb49U7Pl.js";import"./Input.context-COBz_fB8.js";import"./SkeletonLoader.component-Bvx70x6W.js";const Dr={title:"Fields/NumberField",component:n,parameters:{layout:"centered"},argTypes:{...j,...F,onChange:{action:"onChange",description:"Handler called when the numeric value changes",table:{category:"Events"}},step:{control:"number",description:"Amount to increment or decrement by"},formatOptions:{control:"object",description:"Options for formatting the number"},minValue:{control:"number",description:"Minimum value allowed"},maxValue:{control:"number",description:"Maximum value allowed"},defaultValue:{control:"number",description:"Initial value of the input when uncontrolled"},value:{control:"number",description:"Value of the input when controlled"}}},r={args:{size:"large",children:[e.jsx(E,{children:"Label"},"label"),e.jsx(O,{children:"Message"},"message"),e.jsxs(v,{isMerged:!0,children:[e.jsx(n.DecrementButton,{icon:"remove"}),e.jsx(A,{},"input"),e.jsx(n.IncrementButton,{icon:"add"})]},"group"),e.jsx(P,{children:"Error Message"},"error")]}},o={args:{...r.args,minValue:0,maxValue:10}},t={args:{...r.args,defaultValue:10,formatOptions:{style:"currency",currency:"USD"}}},a={args:{...r.args,defaultValue:.5,formatOptions:{style:"percent"}}},s={args:{...r.args,defaultValue:10,formatOptions:{style:"unit",unit:"mile-per-hour"}}},Gr=["Primary","WithBounds","FormatAsCurrency","FormatAsPercent","FormatAsUnit"];var i,m,p;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
