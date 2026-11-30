import{b as L,j as t}from"./iframe-DgEIgRJL.js";import{R as n,d as S,b as T}from"./helpers-DY66x9ht.js";import{R as r,a as j}from"./Radio.component-Az0VWVKq.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-XTs81Cnz.js";import"./useFocusable-BuTTYO6D.js";import"./useObjectRef-Cymapdz8.js";import"./SSRProvider-DD5VVKJU.js";import"./filterDOMProps-CeZl_uWj.js";import"./FocusScope-BwKq_1OF.js";import"./useFocusWithin-DIW6wNL4.js";import"./usePress-BwDkhkxs.js";import"./useField-BLmb3nYo.js";import"./useLabel-C-7vBHBj.js";import"./useLabels-DIVqcXgp.js";import"./context-EXcZGYq1.js";import"./useRenderProps-iztx6gid.js";import"./index-Biy0CUoC.js";import"./RequiredMarker-BiEyJlkW.js";import"./useFormValidationState-BntFNwru.js";import"./Loading.context-CtSbd-3c.js";import"./Label.component-Bp5D33U1.js";import"./mixins-DwVyx3XF.js";import"./index-B3MjBKOG.js";import"./Label.context-C-fp9Scu.js";import"./Message.component-Bj26TXOr.js";import"./Message.context-DgfoOAMw.js";import"./ErrorMessage.component-B3JiHyTY.js";import"./ErrorMessage.context-CLPxMDh4.js";import"./useFormReset-DX5yk4RW.js";import"./useFormValidation-NJeEYETr.js";import"./Inputs.styles-Bc8nNWxb.js";import"./ComboInput.styles-C0e6pS3d.js";import"./SkeletonLoader.component-DHinwNLD.js";import"./TextField.component-CFA_xwFn.js";import"./useTextField-DlwjZZY4.js";import"./Field.styles-zcEPz4qu.js";import"./Provider-CM1m_3Po.js";import"./ComboInput.context-D6X7VxHr.js";import"./Input.context-DfqBIkHu.js";import"./TextArea.context-0yPoKa6j.js";import"./NumberField.component-Dn47WBqz.js";import"./displayName-CEXLPPBu.js";import"./useEvent-BJNsTYCQ.js";import"./useLocalizedStringFormatter-CCvumRy5.js";import"./useNumberFormatter-DZILMUMk.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-BdTsy2Us.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./BaseButton-yrWz_9zZ.js";import"./useFocusRing-BGbkkkuE.js";import"./useButton-DJxzHwCK.js";import"./useLink-B-5lFmx0.js";import"./SpinnerLoader.component-dTSh5ciI.js";import"./Loader.component-B99t_0s7.js";import"./Flex.component-DnI0BI93.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-CInm2FMM.js";import"./Spinner.component-BrFlUGtV.js";import"./ProgressCircle.component-CTdLpa3O.js";import"./colors-PU9nFmCW.js";import"./IconButton.component-DDZkRKxl.js";import"./MaterialIcon.component-I3-mJHvq.js";import"./Icons.styles-ic8cRInP.js";const Fo={title:"Inputs/Choose State/RadioGroup",parameters:{layout:"centered",cssprops:{radio:L}},component:j,subcomponents:{Radio:r},argTypes:{...T,...S,...n,label:{control:"text",table:{category:"Helper Text"}},error:{control:"text",table:{category:"Helper Text"}},message:{control:"text",table:{category:"Helper Text"}},children:{...n.children,description:"The `Radio` options in the group"},isReadOnly:{table:{category:"State"}},value:{description:"The value of the selected radio in a controlled component",control:"select",options:["opt1","opt2","opt3"]},defaultValue:{description:"The value of the selected radio in an uncontrolled component",control:"select",options:["opt1","opt2","opt3"]},orientation:{control:"select",options:["vertical","horizontal"],description:"Sets `aria-orientation` (and, in right-to-left locales, which way the left and right arrow keys move). It doesn't change the visual layout: the radios always stack vertically.",table:{defaultValue:{summary:'"vertical"'}}},onChange:{action:"onChange",description:"Called with the selected radio's value when it changes",table:{category:"Events"}}}},o={args:{label:"Radio Group Label",children:[t.jsx(r,{value:"opt1",children:"Option 1"},"1"),t.jsx(r,{value:"opt2",children:"Option 2"},"2"),t.jsx(r,{value:"opt3",children:"Option 3"},"3")]}},e={args:{label:"Radio Group Label",children:[t.jsx(r,{value:"opt1",children:"Option 1"},"1"),t.jsx(r,{value:"opt2",isDisabled:!0,children:"Option 2"},"2"),t.jsx(r,{value:"opt3",children:"Option 3"},"3")]}},a={args:{...o.args,defaultValue:"opt2"}},i={args:{...o.args,isInvalid:!0,error:"Please choose an option"}},p={args:{...o.args,isLoading:!0,loadingLabel:"Loading"}},qo=["Primary","WithDisabledOptions","WithDefaultValue","WithError","Loading"];var s,l,m;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
