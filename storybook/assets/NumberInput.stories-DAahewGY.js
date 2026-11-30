import{d as E,e as T}from"./helpers-bINrIqMt.js";import{i as U}from"./iframe-BmxXzLjA.js";import{N}from"./NumberInput.component-DHg8EbA0.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-CtVnpjB8.js";import"./useFocusable-Dk29lQ-w.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./preload-helper-Dp1pzeXC.js";import"./index-SUrrfnhQ.js";import"./FloatingFieldInputWrapper-BzplDX39.js";import"./Label.component-Dzhie5dO.js";import"./mixins-Barr6aQo.js";import"./index-DdSpldO2.js";import"./Label.context-CYg4k1GA.js";import"./useRenderProps-DfXVZoG_.js";import"./filterDOMProps-CeZl_uWj.js";import"./Message.component-C2UYzW3H.js";import"./Message.context-CrPUzt6h.js";import"./ErrorMessage.component-BdX3QZl9.js";import"./ErrorMessage.context-CtBO6fZA.js";import"./Inputs.styles-DDzFOODA.js";import"./ComboInput.styles-Dc0m6uMF.js";import"./SkeletonLoader.component-Bvx70x6W.js";import"./context-BYfezJFk.js";import"./TextField.component-RGX1INNe.js";import"./useTextField-ByTrSx62.js";import"./useFormReset-DmGtoM70.js";import"./useField-DR_Z6emy.js";import"./useLabel-BmyKd_4x.js";import"./useLabels-DHXi0b3v.js";import"./useFormValidation-ExLGNcQ_.js";import"./useFormValidationState-CND9Q5h4.js";import"./Field.styles-B1Ki8z6f.js";import"./Provider-Uyn0DCoq.js";import"./ComboInput.context-Cb49U7Pl.js";import"./Input.context-COBz_fB8.js";import"./TextArea.context-BwN8EQIF.js";import"./NumberField.component-DSMOOobM.js";import"./displayName-CEXLPPBu.js";import"./useFocusWithin-RYnZiRt7.js";import"./usePress-C4OWLSpL.js";import"./useEvent-B5l1rQIz.js";import"./useLocalizedStringFormatter-BVVXrs4I.js";import"./useNumberFormatter-C9pk7dwF.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-D-E7dm27.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./BaseButton-c5DGRfG4.js";import"./useFocusRing-Dxz801rF.js";import"./useButton-B9gm0zNa.js";import"./useLink-hfX5F6AU.js";import"./Loading.context-XOQ_jTL5.js";import"./SpinnerLoader.component-C3q-Ypbk.js";import"./Loader.component-CCwa-TX9.js";import"./Flex.component-BNRMpBVI.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BD7JNrhN.js";import"./Spinner.component-D91oQfaZ.js";import"./ProgressCircle.component-BkgeZs3a.js";import"./colors-PU9nFmCW.js";import"./IconButton.component-NC7ePSfZ.js";import"./MaterialIcon.component-Dh0g0baU.js";import"./Icons.styles-5QjWkmnH.js";import"./ComboInput.component-Bvi344kC.js";import"./Input.component-BeMy49A2.js";import"./Group.component-CEx2Dq6n.js";const{fn:W}=__STORYBOOK_MODULE_TEST__,Zr={title:"Inputs/User Input/NumberInput",component:N,parameters:{layout:"centered",cssprops:{input:U}},argTypes:{...T,...E,variant:{options:["default","floating"],description:"Variant of the input",table:{defaultValue:{summary:'"default"'}}},size:{table:{defaultValue:{summary:'"medium"'}}},formatOptions:{control:"object",description:"Options for formatting the number"},minValue:{control:"number",description:"Minimum value allowed"},maxValue:{control:"number",description:"Maximum value allowed"},defaultValue:{control:"number",description:"Initial value of the input when uncontrolled"},step:{control:"number",description:"Amount the value changes by when using the increment and decrement buttons or arrow keys"},onChange:{description:"Called with the new number when the value changes",table:{category:"Events"}}}},r={args:{onChange:W(),label:"Number input"}},t={args:{...r.args,minValue:0,maxValue:100}},e={args:{...r.args,defaultValue:10,formatOptions:{style:"currency",currency:"USD"}}},o={args:{...r.args,defaultValue:.5,formatOptions:{style:"percent"}}},a={args:{...r.args,defaultValue:10,formatOptions:{style:"unit",unit:"mile-per-hour"}}},n={args:{...r.args,variant:"floating"}},i={args:{...r.args,isInvalid:!0,error:"Please enter a valid number"}},s={args:{...r.args,isLoading:!0,loadingLabel:"Loading"}},$r=["Primary","WithBounds","FormatAsCurrency","FormatAsPercent","FormatAsUnit","Floating","WithError","Loading"];var m,p,u;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
