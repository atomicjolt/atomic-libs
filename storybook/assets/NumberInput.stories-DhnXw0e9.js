import{d as E,e as T}from"./helpers-DzPrqJf5.js";import{i as U}from"./iframe-D0sFwd4Q.js";import{N}from"./NumberInput.component-CaHK_GHy.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-D5sVd7gR.js";import"./useFocusable-ACmZm6Qh.js";import"./useObjectRef-B8wPKGbw.js";import"./SSRProvider-BapxASXZ.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DbsiEl6S.js";import"./FloatingFieldInputWrapper-Bb7UCZ9U.js";import"./Label.component-D27nUpTN.js";import"./mixins-DOXUOub5.js";import"./index-CVbAdm-P.js";import"./Label.context-CnfxrhC7.js";import"./useRenderProps-BpXcgCx_.js";import"./filterDOMProps-CeZl_uWj.js";import"./Message.component-DHu9VfZ5.js";import"./Message.context-Cdkonz1G.js";import"./ErrorMessage.component-Du_z71DU.js";import"./ErrorMessage.context-BgKAmOe7.js";import"./Inputs.styles-CITBURL7.js";import"./ComboInput.styles-Bc1ZifMS.js";import"./SkeletonLoader.component-0VMIsDgx.js";import"./context-AWuOsNBq.js";import"./TextField.component-Bkvc1wKO.js";import"./useTextField-Bve5lzxG.js";import"./useFormReset-BvMsyUND.js";import"./useField-B5HMPDi_.js";import"./useLabel-BP6BYAUm.js";import"./useLabels-DkTDneLt.js";import"./useFormValidation-DEEmrAoZ.js";import"./useFormValidationState-BPG-OeRm.js";import"./Field.styles-GdYqUbjY.js";import"./Provider-PDbhjlwx.js";import"./ComboInput.context-BrsZ5B29.js";import"./Input.context-DT1mUpsd.js";import"./TextArea.context-BFAP78eW.js";import"./NumberField.component-B6PWuqVV.js";import"./displayName-CEXLPPBu.js";import"./useFocusWithin-bE1tGCOZ.js";import"./usePress-B1nXpcjU.js";import"./useEvent-DAt_CJk_.js";import"./useLocalizedStringFormatter-DZIVTt4G.js";import"./useNumberFormatter-DNDP1Tds.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-D3IWPaid.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./BaseButton--MaDCgqN.js";import"./useFocusRing-D4iHP4dN.js";import"./useButton-DAo7xOF7.js";import"./useLink-DAmEzTMr.js";import"./Loading.context-CB0ZnGBr.js";import"./SpinnerLoader.component-CO_9HbZN.js";import"./Loader.component-BgWK-fUp.js";import"./Flex.component-qkjff6QG.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C6ui6b9c.js";import"./Spinner.component-DNru7fmM.js";import"./ProgressCircle.component-Cegrz8g-.js";import"./colors-PU9nFmCW.js";import"./IconButton.component-CaM8X-rQ.js";import"./MaterialIcon.component-D5LmHG_A.js";import"./Icons.styles-DO8YejdD.js";import"./ComboInput.component-Do09UtX5.js";import"./Input.component-BexraM6t.js";import"./Group.component-Dsh4Hkss.js";const{fn:W}=__STORYBOOK_MODULE_TEST__,Zr={title:"Inputs/User Input/NumberInput",component:N,parameters:{layout:"centered",cssprops:{input:U}},argTypes:{...T,...E,variant:{options:["default","floating"],description:"Variant of the input",table:{defaultValue:{summary:'"default"'}}},size:{table:{defaultValue:{summary:'"medium"'}}},formatOptions:{control:"object",description:"Options for formatting the number"},minValue:{control:"number",description:"Minimum value allowed"},maxValue:{control:"number",description:"Maximum value allowed"},defaultValue:{control:"number",description:"Initial value of the input when uncontrolled"},step:{control:"number",description:"Amount the value changes by when using the increment and decrement buttons or arrow keys"},onChange:{description:"Called with the new number when the value changes",table:{category:"Events"}}}},r={args:{onChange:W(),label:"Number input"}},t={args:{...r.args,minValue:0,maxValue:100}},e={args:{...r.args,defaultValue:10,formatOptions:{style:"currency",currency:"USD"}}},o={args:{...r.args,defaultValue:.5,formatOptions:{style:"percent"}}},a={args:{...r.args,defaultValue:10,formatOptions:{style:"unit",unit:"mile-per-hour"}}},n={args:{...r.args,variant:"floating"}},i={args:{...r.args,isInvalid:!0,error:"Please enter a valid number"}},s={args:{...r.args,isLoading:!0,loadingLabel:"Loading"}},$r=["Primary","WithBounds","FormatAsCurrency","FormatAsPercent","FormatAsUnit","Floating","WithError","Loading"];var m,p,u;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
