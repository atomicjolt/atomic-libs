import{N as E}from"./NumberInput.component-TBHVQaMc.js";import{d as T,e as U}from"./helpers-DY66x9ht.js";import{i as N}from"./iframe-DgEIgRJL.js";import"./index-Biy0CUoC.js";import"./FloatingFieldInputWrapper-CbalMNfv.js";import"./Label.component-Bp5D33U1.js";import"./mixins-DwVyx3XF.js";import"./index-B3MjBKOG.js";import"./useObjectRef-Cymapdz8.js";import"./SSRProvider-DD5VVKJU.js";import"./Label.context-C-fp9Scu.js";import"./useRenderProps-iztx6gid.js";import"./filterDOMProps-CeZl_uWj.js";import"./Message.component-Bj26TXOr.js";import"./Message.context-DgfoOAMw.js";import"./ErrorMessage.component-B3JiHyTY.js";import"./ErrorMessage.context-CLPxMDh4.js";import"./Inputs.styles-Bc8nNWxb.js";import"./ComboInput.styles-C0e6pS3d.js";import"./SkeletonLoader.component-DHinwNLD.js";import"./context-EXcZGYq1.js";import"./TextField.component-CFA_xwFn.js";import"./useTextField-DlwjZZY4.js";import"./useFocusable-BuTTYO6D.js";import"./useFormReset-DX5yk4RW.js";import"./useField-BLmb3nYo.js";import"./useLabel-C-7vBHBj.js";import"./useLabels-DIVqcXgp.js";import"./useFormValidation-NJeEYETr.js";import"./useFormValidationState-BntFNwru.js";import"./Field.styles-zcEPz4qu.js";import"./Provider-CM1m_3Po.js";import"./ComboInput.context-D6X7VxHr.js";import"./Input.context-DfqBIkHu.js";import"./TextArea.context-0yPoKa6j.js";import"./NumberField.component-Dn47WBqz.js";import"./displayName-CEXLPPBu.js";import"./useFocusWithin-DIW6wNL4.js";import"./usePress-BwDkhkxs.js";import"./useEvent-BJNsTYCQ.js";import"./useLocalizedStringFormatter-CCvumRy5.js";import"./useNumberFormatter-DZILMUMk.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-BdTsy2Us.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./BaseButton-yrWz_9zZ.js";import"./useFocusRing-BGbkkkuE.js";import"./useButton-DJxzHwCK.js";import"./useLink-B-5lFmx0.js";import"./Loading.context-CtSbd-3c.js";import"./SpinnerLoader.component-dTSh5ciI.js";import"./Loader.component-B99t_0s7.js";import"./Flex.component-DnI0BI93.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-CInm2FMM.js";import"./Spinner.component-BrFlUGtV.js";import"./ProgressCircle.component-CTdLpa3O.js";import"./colors-PU9nFmCW.js";import"./IconButton.component-DDZkRKxl.js";import"./MaterialIcon.component-I3-mJHvq.js";import"./Icons.styles-ic8cRInP.js";import"./ComboInput.component-BK8S7Yi_.js";import"./Input.component-DoX1M9ge.js";import"./Group.component-DSThNovD.js";import"./scale-CqCDTNu0.js";import"./Collection-XTs81Cnz.js";import"./preload-helper-Dp1pzeXC.js";const{fn:W}=__STORYBOOK_MODULE_TEST__,Zr={title:"Inputs/User Input/NumberInput",component:E,parameters:{layout:"centered",cssprops:{input:N}},argTypes:{...U,...T,variant:{options:["default","floating"],description:"Variant of the input",table:{defaultValue:{summary:'"default"'}}},size:{table:{defaultValue:{summary:'"medium"'}}},formatOptions:{control:"object",description:"Options for formatting the number"},minValue:{control:"number",description:"Minimum value allowed"},maxValue:{control:"number",description:"Maximum value allowed"},defaultValue:{control:"number",description:"Initial value of the input when uncontrolled"},step:{control:"number",description:"Amount the value changes by when using the increment and decrement buttons or arrow keys"},onChange:{description:"Called with the new number when the value changes",table:{category:"Events"}}}},r={args:{onChange:W(),label:"Number input"}},t={args:{...r.args,minValue:0,maxValue:100}},e={args:{...r.args,defaultValue:10,formatOptions:{style:"currency",currency:"USD"}}},o={args:{...r.args,defaultValue:.5,formatOptions:{style:"percent"}}},a={args:{...r.args,defaultValue:10,formatOptions:{style:"unit",unit:"mile-per-hour"}}},n={args:{...r.args,variant:"floating"}},i={args:{...r.args,isInvalid:!0,error:"Please enter a valid number"}},s={args:{...r.args,isLoading:!0,loadingLabel:"Loading"}},$r=["Primary","WithBounds","FormatAsCurrency","FormatAsPercent","FormatAsUnit","Floating","WithError","Loading"];var m,p,u;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
