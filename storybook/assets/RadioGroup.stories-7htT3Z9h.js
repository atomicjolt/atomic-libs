import{b as L,j as t}from"./iframe-D0sFwd4Q.js";import{R as n,d as S,b as T}from"./helpers-DzPrqJf5.js";import{R as r,a as j}from"./Radio.component-DVLCBvj2.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-D5sVd7gR.js";import"./useFocusable-ACmZm6Qh.js";import"./useObjectRef-B8wPKGbw.js";import"./SSRProvider-BapxASXZ.js";import"./filterDOMProps-CeZl_uWj.js";import"./FocusScope-BkLRj1jk.js";import"./useFocusWithin-bE1tGCOZ.js";import"./usePress-B1nXpcjU.js";import"./useField-B5HMPDi_.js";import"./useLabel-BP6BYAUm.js";import"./useLabels-DkTDneLt.js";import"./context-AWuOsNBq.js";import"./useRenderProps-BpXcgCx_.js";import"./index-DbsiEl6S.js";import"./RequiredMarker-CcNWZN9P.js";import"./useFormValidationState-BPG-OeRm.js";import"./Loading.context-CB0ZnGBr.js";import"./Label.component-D27nUpTN.js";import"./mixins-DOXUOub5.js";import"./index-CVbAdm-P.js";import"./Label.context-CnfxrhC7.js";import"./Message.component-DHu9VfZ5.js";import"./Message.context-Cdkonz1G.js";import"./ErrorMessage.component-Du_z71DU.js";import"./ErrorMessage.context-BgKAmOe7.js";import"./useFormReset-BvMsyUND.js";import"./useFormValidation-DEEmrAoZ.js";import"./Inputs.styles-CITBURL7.js";import"./ComboInput.styles-Bc1ZifMS.js";import"./SkeletonLoader.component-0VMIsDgx.js";import"./TextField.component-Bkvc1wKO.js";import"./useTextField-Bve5lzxG.js";import"./Field.styles-GdYqUbjY.js";import"./Provider-PDbhjlwx.js";import"./ComboInput.context-BrsZ5B29.js";import"./Input.context-DT1mUpsd.js";import"./TextArea.context-BFAP78eW.js";import"./NumberField.component-B6PWuqVV.js";import"./displayName-CEXLPPBu.js";import"./useEvent-DAt_CJk_.js";import"./useLocalizedStringFormatter-DZIVTt4G.js";import"./useNumberFormatter-DNDP1Tds.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-D3IWPaid.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./BaseButton--MaDCgqN.js";import"./useFocusRing-D4iHP4dN.js";import"./useButton-DAo7xOF7.js";import"./useLink-DAmEzTMr.js";import"./SpinnerLoader.component-CO_9HbZN.js";import"./Loader.component-BgWK-fUp.js";import"./Flex.component-qkjff6QG.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C6ui6b9c.js";import"./Spinner.component-DNru7fmM.js";import"./ProgressCircle.component-Cegrz8g-.js";import"./colors-PU9nFmCW.js";import"./IconButton.component-CaM8X-rQ.js";import"./MaterialIcon.component-D5LmHG_A.js";import"./Icons.styles-DO8YejdD.js";const Fo={title:"Inputs/Choose State/RadioGroup",parameters:{layout:"centered",cssprops:{radio:L}},component:j,subcomponents:{Radio:r},argTypes:{...T,...S,...n,label:{control:"text",table:{category:"Helper Text"}},error:{control:"text",table:{category:"Helper Text"}},message:{control:"text",table:{category:"Helper Text"}},children:{...n.children,description:"The `Radio` options in the group"},isReadOnly:{table:{category:"State"}},value:{description:"The value of the selected radio in a controlled component",control:"select",options:["opt1","opt2","opt3"]},defaultValue:{description:"The value of the selected radio in an uncontrolled component",control:"select",options:["opt1","opt2","opt3"]},orientation:{control:"select",options:["vertical","horizontal"],description:"Sets `aria-orientation` (and, in right-to-left locales, which way the left and right arrow keys move). It doesn't change the visual layout: the radios always stack vertically.",table:{defaultValue:{summary:'"vertical"'}}},onChange:{action:"onChange",description:"Called with the selected radio's value when it changes",table:{category:"Events"}}}},o={args:{label:"Radio Group Label",children:[t.jsx(r,{value:"opt1",children:"Option 1"},"1"),t.jsx(r,{value:"opt2",children:"Option 2"},"2"),t.jsx(r,{value:"opt3",children:"Option 3"},"3")]}},e={args:{label:"Radio Group Label",children:[t.jsx(r,{value:"opt1",children:"Option 1"},"1"),t.jsx(r,{value:"opt2",isDisabled:!0,children:"Option 2"},"2"),t.jsx(r,{value:"opt3",children:"Option 3"},"3")]}},a={args:{...o.args,defaultValue:"opt2"}},i={args:{...o.args,isInvalid:!0,error:"Please choose an option"}},p={args:{...o.args,isLoading:!0,loadingLabel:"Loading"}},qo=["Primary","WithDisabledOptions","WithDefaultValue","WithError","Loading"];var s,l,m;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
