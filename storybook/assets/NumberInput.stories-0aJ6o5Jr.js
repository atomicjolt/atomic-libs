import{d as E,e as T}from"./helpers-Bkjsamof.js";import{i as U}from"./iframe-ec9B4GQv.js";import{N}from"./NumberInput.component-C9FUL5_Y.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-DBNPPRSX.js";import"./useFocusable-kqOf9hCg.js";import"./useObjectRef-BWKPmz46.js";import"./SSRProvider-DOF0XmQ2.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CBjKvOJ2.js";import"./FloatingFieldInputWrapper-DRWTp39q.js";import"./Label.component-CkySeA_g.js";import"./mixins-hFhjTf_P.js";import"./index-BF9GtI8q.js";import"./Label.context-C39nZnWs.js";import"./useRenderProps-Bc8VOaF3.js";import"./filterDOMProps-CeZl_uWj.js";import"./Message.component-CmEqvEoN.js";import"./Message.context-CibTWmU1.js";import"./ErrorMessage.component-BGMmORXH.js";import"./ErrorMessage.context-By2FGbH6.js";import"./Inputs.styles-Btb2mM_7.js";import"./ComboInput.styles-DRQvl9Rq.js";import"./SkeletonLoader.component-Bp3oBFxf.js";import"./context-DbTLF7vv.js";import"./TextField.component-DPze_S85.js";import"./useTextField-BUTaw4QC.js";import"./useFormReset-D3xQQA4i.js";import"./useField-Br0zVbKQ.js";import"./useLabel-CwEQBRol.js";import"./useLabels-BYAFS1HK.js";import"./useFormValidation-DMRbl_rY.js";import"./useFormValidationState-CVvstOyq.js";import"./Field.styles-B4oxEiA3.js";import"./Provider-C7jzY-D7.js";import"./ComboInput.context-Bf3raRbZ.js";import"./Input.context-C1rrh4ye.js";import"./TextArea.context-Bs5VoUHS.js";import"./NumberField.component-CfutYqKH.js";import"./displayName-CEXLPPBu.js";import"./useFocusWithin-Clk-oMPR.js";import"./usePress-CYHIjFyA.js";import"./useEvent-CuPcWaY2.js";import"./useLocalizedStringFormatter-mjH2n0Qf.js";import"./useNumberFormatter-Co6uPhD7.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-DoB9gcse.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./BaseButton-CfIOhegq.js";import"./useFocusRing-CNWKjXiJ.js";import"./useButton-Ogjlf_JQ.js";import"./useLink-BBvlQ6Mc.js";import"./Loading.context-DmqOMZp-.js";import"./SpinnerLoader.component-B9WfDeUf.js";import"./Loader.component-DEgh0XB8.js";import"./Flex.component-oSndixDD.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-D-ZhrqG3.js";import"./Spinner.component-Bl7NhJPV.js";import"./ProgressCircle.component-BnzjFWTs.js";import"./colors-PU9nFmCW.js";import"./IconButton.component-CAe5SA8p.js";import"./MaterialIcon.component-DIzBeq7t.js";import"./Icons.styles-lAUpXTeI.js";import"./ComboInput.component-D5R0vSKG.js";import"./Input.component-CItJJhkD.js";import"./Group.component-AkCUpnNJ.js";const{fn:W}=__STORYBOOK_MODULE_TEST__,Zr={title:"Inputs/User Input/NumberInput",component:N,parameters:{layout:"centered",cssprops:{input:U}},argTypes:{...T,...E,variant:{options:["default","floating"],description:"Variant of the input",table:{defaultValue:{summary:'"default"'}}},size:{table:{defaultValue:{summary:'"medium"'}}},formatOptions:{control:"object",description:"Options for formatting the number"},minValue:{control:"number",description:"Minimum value allowed"},maxValue:{control:"number",description:"Maximum value allowed"},defaultValue:{control:"number",description:"Initial value of the input when uncontrolled"},step:{control:"number",description:"Amount the value changes by when using the increment and decrement buttons or arrow keys"},onChange:{description:"Called with the new number when the value changes",table:{category:"Events"}}}},r={args:{onChange:W(),label:"Number input"}},t={args:{...r.args,minValue:0,maxValue:100}},e={args:{...r.args,defaultValue:10,formatOptions:{style:"currency",currency:"USD"}}},o={args:{...r.args,defaultValue:.5,formatOptions:{style:"percent"}}},a={args:{...r.args,defaultValue:10,formatOptions:{style:"unit",unit:"mile-per-hour"}}},n={args:{...r.args,variant:"floating"}},i={args:{...r.args,isInvalid:!0,error:"Please enter a valid number"}},s={args:{...r.args,isLoading:!0,loadingLabel:"Loading"}},$r=["Primary","WithBounds","FormatAsCurrency","FormatAsPercent","FormatAsUnit","Floating","WithError","Loading"];var m,p,u;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
