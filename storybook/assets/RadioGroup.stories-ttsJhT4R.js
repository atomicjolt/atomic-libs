import{b as L,j as t}from"./iframe-Bo9xiwL-.js";import{R as n,d as S,b as T}from"./helpers-C4kCQ-u3.js";import{R as r,a as j}from"./Radio.component-BpnVClcA.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-C9Ob6ciQ.js";import"./useFocusable-DgXTnOD6.js";import"./useObjectRef-DiUC--kx.js";import"./SSRProvider-eu_FXDRm.js";import"./filterDOMProps-CeZl_uWj.js";import"./FocusScope-BFQV0GLS.js";import"./useFocusWithin-CjccIMhh.js";import"./usePress-DRtqilon.js";import"./useField-SfFFnUxJ.js";import"./useLabel-CFEzDy-f.js";import"./useLabels-UgNW6Qir.js";import"./context-Bv5OJANc.js";import"./useRenderProps-BnlTWYGw.js";import"./index-B_9Z6Wt9.js";import"./RequiredMarker-CPMAB5E_.js";import"./useFormValidationState-CLVGCD1-.js";import"./Loading.context-9rk1PD52.js";import"./Label.component-BGLzCBRp.js";import"./mixins-CHsKzAQl.js";import"./index-CqrU4GCL.js";import"./Label.context-DUudNa37.js";import"./Message.component-Dh13QLZR.js";import"./Message.context-BKN4OQi9.js";import"./ErrorMessage.component-weib-r9d.js";import"./ErrorMessage.context-CzYFuD4E.js";import"./useFormReset-Q-bRZBJ6.js";import"./useFormValidation-jEfbY4dS.js";import"./Inputs.styles-BXyGmBeD.js";import"./ComboInput.styles-CJ1o71UP.js";import"./SkeletonLoader.component-BmH0ZJBy.js";import"./TextField.component-U0t2scLp.js";import"./useTextField-CQ8NgYi8.js";import"./Field.styles-C5bpNeyC.js";import"./Provider-CbXv9H5K.js";import"./ComboInput.context-D9fESPdS.js";import"./Input.context-CnXCntrJ.js";import"./TextArea.context-Bcxj6dlK.js";import"./NumberField.component-BlqIksoV.js";import"./displayName-CEXLPPBu.js";import"./useEvent-ClQgNHFx.js";import"./useLocalizedStringFormatter-BjNPL43o.js";import"./useNumberFormatter-Bv5cI3Hx.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-D97Di1PG.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./BaseButton-DMq3r57k.js";import"./useFocusRing-aqU-DO8j.js";import"./useButton-DXLq_q2O.js";import"./useLink-B405196K.js";import"./SpinnerLoader.component-DMevpmd9.js";import"./Spinner.component-Cz9Dkhn1.js";import"./ProgressCircle.component-iLrzvzYu.js";import"./colors-PU9nFmCW.js";import"./Loader.component-CZAx7Zis.js";import"./Flex.component-B_mOAHkw.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C4JLrpVy.js";import"./IconButton.component-VFNqY6e1.js";import"./MaterialIcon.component-CCYJj4ZX.js";import"./Icons.styles-BvoOCAlB.js";const Fo={title:"Inputs/Choose State/RadioGroup",parameters:{layout:"centered",cssprops:{radio:L}},component:j,subcomponents:{Radio:r},argTypes:{...T,...S,...n,label:{control:"text",table:{category:"Helper Text"}},error:{control:"text",table:{category:"Helper Text"}},message:{control:"text",table:{category:"Helper Text"}},children:{...n.children,description:"The `Radio` options in the group"},isReadOnly:{table:{category:"State"}},value:{description:"The value of the selected radio in a controlled component",control:"select",options:["opt1","opt2","opt3"]},defaultValue:{description:"The value of the selected radio in an uncontrolled component",control:"select",options:["opt1","opt2","opt3"]},orientation:{control:"select",options:["vertical","horizontal"],description:"Sets `aria-orientation` (and, in right-to-left locales, which way the left and right arrow keys move). It doesn't change the visual layout: the radios always stack vertically.",table:{defaultValue:{summary:'"vertical"'}}},onChange:{action:"onChange",description:"Called with the selected radio's value when it changes",table:{category:"Events"}}}},o={args:{label:"Radio Group Label",children:[t.jsx(r,{value:"opt1",children:"Option 1"},"1"),t.jsx(r,{value:"opt2",children:"Option 2"},"2"),t.jsx(r,{value:"opt3",children:"Option 3"},"3")]}},e={args:{label:"Radio Group Label",children:[t.jsx(r,{value:"opt1",children:"Option 1"},"1"),t.jsx(r,{value:"opt2",isDisabled:!0,children:"Option 2"},"2"),t.jsx(r,{value:"opt3",children:"Option 3"},"3")]}},a={args:{...o.args,defaultValue:"opt2"}},i={args:{...o.args,isInvalid:!0,error:"Please choose an option"}},p={args:{...o.args,isLoading:!0,loadingLabel:"Loading"}},qo=["Primary","WithDisabledOptions","WithDefaultValue","WithError","Loading"];var s,l,m;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    label: "Radio Group Label",
    children: [<Radio key="1" value="opt1">
        Option 1
      </Radio>, <Radio key="2" value="opt2">
        Option 2
      </Radio>, <Radio key="3" value="opt3">
        Option 3
      </Radio>]
  }
}`,...(m=(l=o.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var d,c,u;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    label: "Radio Group Label",
    children: [<Radio key="1" value="opt1">
        Option 1
      </Radio>, <Radio key="2" value="opt2" isDisabled>
        Option 2
      </Radio>, <Radio key="3" value="opt3">
        Option 3
      </Radio>]
  }
}`,...(u=(c=e.parameters)==null?void 0:c.docs)==null?void 0:u.source}}};var g,h,y;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultValue: "opt2"
  }
}`,...(y=(h=a.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};var R,b,v;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isInvalid: true,
    error: "Please choose an option"
  }
}`,...(v=(b=i.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var x,O,f;p.parameters={...p.parameters,docs:{...(x=p.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isLoading: true,
    loadingLabel: "Loading"
  }
}`,...(f=(O=p.parameters)==null?void 0:O.docs)==null?void 0:f.source}}};export{p as Loading,o as Primary,a as WithDefaultValue,e as WithDisabledOptions,i as WithError,qo as __namedExportsOrder,Fo as default};
