import{j as r}from"./iframe-ec9B4GQv.js";import{M as y}from"./MaterialIcon.component-DIzBeq7t.js";import{I as a}from"./IconButton.component-CAe5SA8p.js";import{d as L,R as v}from"./helpers-Bkjsamof.js";import{C as p}from"./ComboInput.component-D5R0vSKG.js";import{I as m}from"./Input.component-CItJJhkD.js";import{N as C}from"./NumberField.component-CfutYqKH.js";import{G as N}from"./Group.component-AkCUpnNJ.js";import{T as S}from"./Text.component-CSSt2tuM.js";import"./preload-helper-Dp1pzeXC.js";import"./useRenderProps-Bc8VOaF3.js";import"./index-CBjKvOJ2.js";import"./Icons.styles-lAUpXTeI.js";import"./useObjectRef-BWKPmz46.js";import"./SSRProvider-DOF0XmQ2.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFocusable-kqOf9hCg.js";import"./BaseButton-CfIOhegq.js";import"./mixins-hFhjTf_P.js";import"./index-BF9GtI8q.js";import"./useFocusRing-CNWKjXiJ.js";import"./useFocusWithin-Clk-oMPR.js";import"./usePress-CYHIjFyA.js";import"./useButton-Ogjlf_JQ.js";import"./useLink-BBvlQ6Mc.js";import"./Loading.context-DmqOMZp-.js";import"./SpinnerLoader.component-B9WfDeUf.js";import"./Loader.component-DEgh0XB8.js";import"./Flex.component-oSndixDD.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-D-ZhrqG3.js";import"./Spinner.component-Bl7NhJPV.js";import"./ProgressCircle.component-BnzjFWTs.js";import"./useLabel-CwEQBRol.js";import"./useLabels-BYAFS1HK.js";import"./useNumberFormatter-Co6uPhD7.js";import"./context-DbTLF7vv.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./scale-CqCDTNu0.js";import"./Collection-DBNPPRSX.js";import"./ComboInput.context-Bf3raRbZ.js";import"./ComboInput.styles-DRQvl9Rq.js";import"./SkeletonLoader.component-Bp3oBFxf.js";import"./Input.context-C1rrh4ye.js";import"./displayName-CEXLPPBu.js";import"./useFormReset-D3xQQA4i.js";import"./useFormValidationState-CVvstOyq.js";import"./useEvent-CuPcWaY2.js";import"./useTextField-BUTaw4QC.js";import"./useField-Br0zVbKQ.js";import"./useFormValidation-DMRbl_rY.js";import"./useLocalizedStringFormatter-mjH2n0Qf.js";import"./useSpinButton-DoB9gcse.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./Field.styles-B4oxEiA3.js";import"./Provider-C7jzY-D7.js";import"./Label.context-C39nZnWs.js";import"./Message.context-CibTWmU1.js";import"./ErrorMessage.context-By2FGbH6.js";import"./typography-DqSTiArL.js";const _r={title:"Fields/ComboInput",component:p,parameters:{layout:"centered"},argTypes:{...v,padding:{control:"select",options:["left","right","both"]},...L}},o={args:{children:[r.jsx(y,{icon:"search"},"icon"),r.jsx(m,{placeholder:"Search"},"actual-input")],padding:"both"}},t={args:{...o.args,isLoading:!0,loadingLabel:"Loading"}},i={render:n=>r.jsx(p,{...n}),args:{padding:"left",children:[r.jsx(m,{},"input"),r.jsx(S,{$size:"3",children:"/10"},"text"),r.jsx(a,{icon:"search",variant:"ghost"},"icon")]}},e={render:n=>r.jsx(C,{children:r.jsxs(p,{...n,children:[r.jsx(m,{}),r.jsxs(N,{children:[r.jsx(a,{slot:"decrement",icon:"remove",variant:"ghost"}),r.jsx(a,{slot:"increment",icon:"add",variant:"ghost"})]})]})}),args:{padding:"left"}},zr=["Primary","Loading","NumberInputWithSearch","NumberFieldWithButtons"];var s,c,d;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    children: [<MaterialIcon icon="search" key="icon" />, <Input placeholder="Search" key="actual-input" />],
    padding: "both"
  }
}`,...(d=(c=o.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var u,g,l;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isLoading: true,
    loadingLabel: "Loading"
  }
}`,...(l=(g=t.parameters)==null?void 0:g.docs)==null?void 0:l.source}}};var h,x,I;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: args => <ComboInput {...args}></ComboInput>,
  args: {
    padding: "left",
    children: [<Input key="input" />, <Text key="text" $size="3">
        /10
      </Text>, <IconButton icon="search" variant="ghost" key="icon" />]
  }
}`,...(I=(x=i.parameters)==null?void 0:x.docs)==null?void 0:I.source}}};var b,f,j;e.parameters={...e.parameters,docs:{...(b=e.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: args => <NumberField>
      <ComboInput {...args}>
        <Input />
        <Group>
          <IconButton slot="decrement" icon="remove" variant="ghost" />
          <IconButton slot="increment" icon="add" variant="ghost" />
        </Group>
      </ComboInput>
    </NumberField>,
  args: {
    padding: "left"
  }
}`,...(j=(f=e.parameters)==null?void 0:f.docs)==null?void 0:j.source}}};export{t as Loading,e as NumberFieldWithButtons,i as NumberInputWithSearch,o as Primary,zr as __namedExportsOrder,_r as default};
