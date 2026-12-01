import{j as e}from"./iframe-ec9B4GQv.js";import{d as F,b as j}from"./helpers-Bkjsamof.js";import{N as n}from"./NumberField.component-CfutYqKH.js";import{L as E}from"./Label.component-CkySeA_g.js";import{M as O}from"./Message.component-CmEqvEoN.js";import{G as v}from"./Group.component-AkCUpnNJ.js";import{I as A}from"./Input.component-CItJJhkD.js";import{E as P}from"./ErrorMessage.component-BGMmORXH.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-DBNPPRSX.js";import"./useFocusable-kqOf9hCg.js";import"./useObjectRef-BWKPmz46.js";import"./SSRProvider-DOF0XmQ2.js";import"./displayName-CEXLPPBu.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFormReset-D3xQQA4i.js";import"./useFormValidationState-CVvstOyq.js";import"./useFocusWithin-Clk-oMPR.js";import"./usePress-CYHIjFyA.js";import"./useEvent-CuPcWaY2.js";import"./useTextField-BUTaw4QC.js";import"./useField-Br0zVbKQ.js";import"./useLabel-CwEQBRol.js";import"./useLabels-BYAFS1HK.js";import"./useFormValidation-DMRbl_rY.js";import"./useLocalizedStringFormatter-mjH2n0Qf.js";import"./context-DbTLF7vv.js";import"./useNumberFormatter-Co6uPhD7.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-DoB9gcse.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./useRenderProps-Bc8VOaF3.js";import"./index-CBjKvOJ2.js";import"./BaseButton-CfIOhegq.js";import"./mixins-hFhjTf_P.js";import"./index-BF9GtI8q.js";import"./useFocusRing-CNWKjXiJ.js";import"./useButton-Ogjlf_JQ.js";import"./useLink-BBvlQ6Mc.js";import"./Loading.context-DmqOMZp-.js";import"./SpinnerLoader.component-B9WfDeUf.js";import"./Loader.component-DEgh0XB8.js";import"./Flex.component-oSndixDD.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-D-ZhrqG3.js";import"./Spinner.component-Bl7NhJPV.js";import"./ProgressCircle.component-BnzjFWTs.js";import"./colors-PU9nFmCW.js";import"./Field.styles-B4oxEiA3.js";import"./Provider-C7jzY-D7.js";import"./IconButton.component-CAe5SA8p.js";import"./MaterialIcon.component-DIzBeq7t.js";import"./Icons.styles-lAUpXTeI.js";import"./Label.context-C39nZnWs.js";import"./Message.context-CibTWmU1.js";import"./ErrorMessage.context-By2FGbH6.js";import"./ComboInput.context-Bf3raRbZ.js";import"./Input.context-C1rrh4ye.js";import"./SkeletonLoader.component-Bp3oBFxf.js";const Dr={title:"Fields/NumberField",component:n,parameters:{layout:"centered"},argTypes:{...j,...F,size:{table:{defaultValue:{summary:'"medium"'}}},onChange:{action:"onChange",description:"Handler called when the numeric value changes",table:{category:"Events"}},step:{control:"number",description:"Amount to increment or decrement by"},formatOptions:{control:"object",description:"Options for formatting the number"},minValue:{control:"number",description:"Minimum value allowed"},maxValue:{control:"number",description:"Maximum value allowed"},defaultValue:{control:"number",description:"Initial value of the input when uncontrolled"},value:{control:"number",description:"Value of the input when controlled"}}},r={args:{size:"large",children:[e.jsx(E,{children:"Label"},"label"),e.jsx(O,{children:"Message"},"message"),e.jsxs(v,{isMerged:!0,children:[e.jsx(n.DecrementButton,{icon:"remove"}),e.jsx(A,{},"input"),e.jsx(n.IncrementButton,{icon:"add"})]},"group"),e.jsx(P,{children:"Error Message"},"error")]}},o={args:{...r.args,minValue:0,maxValue:10}},t={args:{...r.args,defaultValue:10,formatOptions:{style:"currency",currency:"USD"}}},a={args:{...r.args,defaultValue:.5,formatOptions:{style:"percent"}}},s={args:{...r.args,defaultValue:10,formatOptions:{style:"unit",unit:"mile-per-hour"}}},Gr=["Primary","WithBounds","FormatAsCurrency","FormatAsPercent","FormatAsUnit"];var i,m,p;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    size: "large",
    children: [<Label key="label">Label</Label>, <Message key="message">Message</Message>, <Group isMerged key="group">
        <NumberField.DecrementButton icon="remove" />
        <Input key="input" />
        <NumberField.IncrementButton icon="add" />
      </Group>, <ErrorMessage key="error">Error Message</ErrorMessage>]
  }
}`,...(p=(m=r.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var u,c,l;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    minValue: 0,
    maxValue: 10
  }
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,g,y;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
