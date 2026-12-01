import{b as L,j as t}from"./iframe-ec9B4GQv.js";import{R as n,d as S,b as T}from"./helpers-Bkjsamof.js";import{R as r,a as j}from"./Radio.component-CNEwMYIz.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-DBNPPRSX.js";import"./useFocusable-kqOf9hCg.js";import"./useObjectRef-BWKPmz46.js";import"./SSRProvider-DOF0XmQ2.js";import"./filterDOMProps-CeZl_uWj.js";import"./FocusScope-B5l8jgnF.js";import"./useFocusWithin-Clk-oMPR.js";import"./usePress-CYHIjFyA.js";import"./useField-Br0zVbKQ.js";import"./useLabel-CwEQBRol.js";import"./useLabels-BYAFS1HK.js";import"./context-DbTLF7vv.js";import"./useRenderProps-Bc8VOaF3.js";import"./index-CBjKvOJ2.js";import"./RequiredMarker-Bnv7VEu5.js";import"./useFormValidationState-CVvstOyq.js";import"./Loading.context-DmqOMZp-.js";import"./Label.component-CkySeA_g.js";import"./mixins-hFhjTf_P.js";import"./index-BF9GtI8q.js";import"./Label.context-C39nZnWs.js";import"./Message.component-CmEqvEoN.js";import"./Message.context-CibTWmU1.js";import"./ErrorMessage.component-BGMmORXH.js";import"./ErrorMessage.context-By2FGbH6.js";import"./useFormReset-D3xQQA4i.js";import"./useFormValidation-DMRbl_rY.js";import"./Inputs.styles-Btb2mM_7.js";import"./ComboInput.styles-DRQvl9Rq.js";import"./SkeletonLoader.component-Bp3oBFxf.js";import"./TextField.component-DPze_S85.js";import"./useTextField-BUTaw4QC.js";import"./Field.styles-B4oxEiA3.js";import"./Provider-C7jzY-D7.js";import"./ComboInput.context-Bf3raRbZ.js";import"./Input.context-C1rrh4ye.js";import"./TextArea.context-Bs5VoUHS.js";import"./NumberField.component-CfutYqKH.js";import"./displayName-CEXLPPBu.js";import"./useEvent-CuPcWaY2.js";import"./useLocalizedStringFormatter-mjH2n0Qf.js";import"./useNumberFormatter-Co6uPhD7.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-DoB9gcse.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./BaseButton-CfIOhegq.js";import"./useFocusRing-CNWKjXiJ.js";import"./useButton-Ogjlf_JQ.js";import"./useLink-BBvlQ6Mc.js";import"./SpinnerLoader.component-B9WfDeUf.js";import"./Loader.component-DEgh0XB8.js";import"./Flex.component-oSndixDD.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-D-ZhrqG3.js";import"./Spinner.component-Bl7NhJPV.js";import"./ProgressCircle.component-BnzjFWTs.js";import"./colors-PU9nFmCW.js";import"./IconButton.component-CAe5SA8p.js";import"./MaterialIcon.component-DIzBeq7t.js";import"./Icons.styles-lAUpXTeI.js";const Fo={title:"Inputs/Choose State/RadioGroup",parameters:{layout:"centered",cssprops:{radio:L}},component:j,subcomponents:{Radio:r},argTypes:{...T,...S,...n,label:{control:"text",table:{category:"Helper Text"}},error:{control:"text",table:{category:"Helper Text"}},message:{control:"text",table:{category:"Helper Text"}},children:{...n.children,description:"The `Radio` options in the group"},isReadOnly:{table:{category:"State"}},value:{description:"The value of the selected radio in a controlled component",control:"select",options:["opt1","opt2","opt3"]},defaultValue:{description:"The value of the selected radio in an uncontrolled component",control:"select",options:["opt1","opt2","opt3"]},orientation:{control:"select",options:["vertical","horizontal"],description:"Sets `aria-orientation` (and, in right-to-left locales, which way the left and right arrow keys move). It doesn't change the visual layout: the radios always stack vertically.",table:{defaultValue:{summary:'"vertical"'}}},onChange:{action:"onChange",description:"Called with the selected radio's value when it changes",table:{category:"Events"}}}},o={args:{label:"Radio Group Label",children:[t.jsx(r,{value:"opt1",children:"Option 1"},"1"),t.jsx(r,{value:"opt2",children:"Option 2"},"2"),t.jsx(r,{value:"opt3",children:"Option 3"},"3")]}},e={args:{label:"Radio Group Label",children:[t.jsx(r,{value:"opt1",children:"Option 1"},"1"),t.jsx(r,{value:"opt2",isDisabled:!0,children:"Option 2"},"2"),t.jsx(r,{value:"opt3",children:"Option 3"},"3")]}},a={args:{...o.args,defaultValue:"opt2"}},i={args:{...o.args,isInvalid:!0,error:"Please choose an option"}},p={args:{...o.args,isLoading:!0,loadingLabel:"Loading"}},qo=["Primary","WithDisabledOptions","WithDefaultValue","WithError","Loading"];var s,l,m;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
