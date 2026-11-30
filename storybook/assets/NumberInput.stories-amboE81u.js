import{d as E,e as T}from"./helpers-C4kCQ-u3.js";import{i as U}from"./iframe-Bo9xiwL-.js";import{N}from"./NumberInput.component-qQMuvk_x.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-C9Ob6ciQ.js";import"./useFocusable-DgXTnOD6.js";import"./useObjectRef-DiUC--kx.js";import"./SSRProvider-eu_FXDRm.js";import"./preload-helper-Dp1pzeXC.js";import"./index-B_9Z6Wt9.js";import"./FloatingFieldInputWrapper-g2nobJrW.js";import"./Label.component-BGLzCBRp.js";import"./mixins-CHsKzAQl.js";import"./index-CqrU4GCL.js";import"./Label.context-DUudNa37.js";import"./useRenderProps-BnlTWYGw.js";import"./filterDOMProps-CeZl_uWj.js";import"./Message.component-Dh13QLZR.js";import"./Message.context-BKN4OQi9.js";import"./ErrorMessage.component-weib-r9d.js";import"./ErrorMessage.context-CzYFuD4E.js";import"./Inputs.styles-BXyGmBeD.js";import"./ComboInput.styles-CJ1o71UP.js";import"./SkeletonLoader.component-BmH0ZJBy.js";import"./context-Bv5OJANc.js";import"./TextField.component-U0t2scLp.js";import"./useTextField-CQ8NgYi8.js";import"./useFormReset-Q-bRZBJ6.js";import"./useField-SfFFnUxJ.js";import"./useLabel-CFEzDy-f.js";import"./useLabels-UgNW6Qir.js";import"./useFormValidation-jEfbY4dS.js";import"./useFormValidationState-CLVGCD1-.js";import"./Field.styles-C5bpNeyC.js";import"./Provider-CbXv9H5K.js";import"./ComboInput.context-D9fESPdS.js";import"./Input.context-CnXCntrJ.js";import"./TextArea.context-Bcxj6dlK.js";import"./NumberField.component-BlqIksoV.js";import"./displayName-CEXLPPBu.js";import"./useFocusWithin-CjccIMhh.js";import"./usePress-DRtqilon.js";import"./useEvent-ClQgNHFx.js";import"./useLocalizedStringFormatter-BjNPL43o.js";import"./useNumberFormatter-Bv5cI3Hx.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-D97Di1PG.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./BaseButton-DMq3r57k.js";import"./useFocusRing-aqU-DO8j.js";import"./useButton-DXLq_q2O.js";import"./useLink-B405196K.js";import"./Loading.context-9rk1PD52.js";import"./SpinnerLoader.component-DMevpmd9.js";import"./Spinner.component-Cz9Dkhn1.js";import"./ProgressCircle.component-iLrzvzYu.js";import"./colors-PU9nFmCW.js";import"./Loader.component-CZAx7Zis.js";import"./Flex.component-B_mOAHkw.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C4JLrpVy.js";import"./IconButton.component-VFNqY6e1.js";import"./MaterialIcon.component-CCYJj4ZX.js";import"./Icons.styles-BvoOCAlB.js";import"./ComboInput.component-B6061ZC_.js";import"./Input.component-BeRvCyzN.js";import"./Group.component-D57cCLX3.js";const{fn:W}=__STORYBOOK_MODULE_TEST__,Zr={title:"Inputs/User Input/NumberInput",component:N,parameters:{layout:"centered",cssprops:{input:U}},argTypes:{...T,...E,variant:{options:["default","floating"],description:"Variant of the input",table:{defaultValue:{summary:'"default"'}}},size:{table:{defaultValue:{summary:'"medium"'}}},formatOptions:{control:"object",description:"Options for formatting the number"},minValue:{control:"number",description:"Minimum value allowed"},maxValue:{control:"number",description:"Maximum value allowed"},defaultValue:{control:"number",description:"Initial value of the input when uncontrolled"},step:{control:"number",description:"Amount the value changes by when using the increment and decrement buttons or arrow keys"},onChange:{description:"Called with the new number when the value changes",table:{category:"Events"}}}},r={args:{onChange:W(),label:"Number input"}},t={args:{...r.args,minValue:0,maxValue:100}},e={args:{...r.args,defaultValue:10,formatOptions:{style:"currency",currency:"USD"}}},o={args:{...r.args,defaultValue:.5,formatOptions:{style:"percent"}}},a={args:{...r.args,defaultValue:10,formatOptions:{style:"unit",unit:"mile-per-hour"}}},n={args:{...r.args,variant:"floating"}},i={args:{...r.args,isInvalid:!0,error:"Please enter a valid number"}},s={args:{...r.args,isLoading:!0,loadingLabel:"Loading"}},$r=["Primary","WithBounds","FormatAsCurrency","FormatAsPercent","FormatAsUnit","Floating","WithError","Loading"];var m,p,u;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    onChange: fn(),
    label: "Number input"
  }
}`,...(u=(p=r.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var c,l,d;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    minValue: 0,
    maxValue: 100
  }
}`,...(d=(l=t.parameters)==null?void 0:l.docs)==null?void 0:d.source}}};var g,f,y;e.parameters={...e.parameters,docs:{...(g=e.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultValue: 10,
    formatOptions: {
      style: "currency",
      currency: "USD"
    }
  }
}`,...(y=(f=e.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var b,h,V;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultValue: 0.5,
    formatOptions: {
      style: "percent"
    }
  }
}`,...(V=(h=o.parameters)==null?void 0:h.docs)==null?void 0:V.source}}};var v,O,P;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultValue: 10,
    formatOptions: {
      style: "unit",
      unit: "mile-per-hour"
    }
  }
}`,...(P=(O=a.parameters)==null?void 0:O.docs)==null?void 0:P.source}}};var S,L,w;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "floating"
  }
}`,...(w=(L=n.parameters)==null?void 0:L.docs)==null?void 0:w.source}}};var A,F,I;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isInvalid: true,
    error: "Please enter a valid number"
  }
}`,...(I=(F=i.parameters)==null?void 0:F.docs)==null?void 0:I.source}}};var _,x,C;s.parameters={...s.parameters,docs:{...(_=s.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isLoading: true,
    loadingLabel: "Loading"
  }
}`,...(C=(x=s.parameters)==null?void 0:x.docs)==null?void 0:C.source}}};export{n as Floating,e as FormatAsCurrency,o as FormatAsPercent,a as FormatAsUnit,s as Loading,r as Primary,t as WithBounds,i as WithError,$r as __namedExportsOrder,Zr as default};
