import{j as r}from"./iframe-DgEIgRJL.js";import{M as y}from"./MaterialIcon.component-I3-mJHvq.js";import{I as a}from"./IconButton.component-DDZkRKxl.js";import{d as L,R as v}from"./helpers-DY66x9ht.js";import{C as p}from"./ComboInput.component-BK8S7Yi_.js";import{I as m}from"./Input.component-DoX1M9ge.js";import{N as C}from"./NumberField.component-Dn47WBqz.js";import{G as N}from"./Group.component-DSThNovD.js";import{T as S}from"./Text.component-Bj7_Fugn.js";import"./preload-helper-Dp1pzeXC.js";import"./useRenderProps-iztx6gid.js";import"./index-Biy0CUoC.js";import"./Icons.styles-ic8cRInP.js";import"./useObjectRef-Cymapdz8.js";import"./SSRProvider-DD5VVKJU.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFocusable-BuTTYO6D.js";import"./BaseButton-yrWz_9zZ.js";import"./mixins-DwVyx3XF.js";import"./index-B3MjBKOG.js";import"./useFocusRing-BGbkkkuE.js";import"./useFocusWithin-DIW6wNL4.js";import"./usePress-BwDkhkxs.js";import"./useButton-DJxzHwCK.js";import"./useLink-B-5lFmx0.js";import"./Loading.context-CtSbd-3c.js";import"./SpinnerLoader.component-dTSh5ciI.js";import"./Loader.component-B99t_0s7.js";import"./Flex.component-DnI0BI93.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-CInm2FMM.js";import"./Spinner.component-BrFlUGtV.js";import"./ProgressCircle.component-CTdLpa3O.js";import"./useLabel-C-7vBHBj.js";import"./useLabels-DIVqcXgp.js";import"./useNumberFormatter-DZILMUMk.js";import"./context-EXcZGYq1.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./scale-CqCDTNu0.js";import"./Collection-XTs81Cnz.js";import"./ComboInput.context-D6X7VxHr.js";import"./ComboInput.styles-C0e6pS3d.js";import"./SkeletonLoader.component-DHinwNLD.js";import"./Input.context-DfqBIkHu.js";import"./displayName-CEXLPPBu.js";import"./useFormReset-DX5yk4RW.js";import"./useFormValidationState-BntFNwru.js";import"./useEvent-BJNsTYCQ.js";import"./useTextField-DlwjZZY4.js";import"./useField-BLmb3nYo.js";import"./useFormValidation-NJeEYETr.js";import"./useLocalizedStringFormatter-CCvumRy5.js";import"./useSpinButton-BdTsy2Us.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./Field.styles-zcEPz4qu.js";import"./Provider-CM1m_3Po.js";import"./Label.context-C-fp9Scu.js";import"./Message.context-DgfoOAMw.js";import"./ErrorMessage.context-CLPxMDh4.js";import"./typography-DqSTiArL.js";const _r={title:"Fields/ComboInput",component:p,parameters:{layout:"centered"},argTypes:{...v,padding:{control:"select",options:["left","right","both"]},...L}},o={args:{children:[r.jsx(y,{icon:"search"},"icon"),r.jsx(m,{placeholder:"Search"},"actual-input")],padding:"both"}},t={args:{...o.args,isLoading:!0,loadingLabel:"Loading"}},i={render:n=>r.jsx(p,{...n}),args:{padding:"left",children:[r.jsx(m,{},"input"),r.jsx(S,{$size:"3",children:"/10"},"text"),r.jsx(a,{icon:"search",variant:"ghost"},"icon")]}},e={render:n=>r.jsx(C,{children:r.jsxs(p,{...n,children:[r.jsx(m,{}),r.jsxs(N,{children:[r.jsx(a,{slot:"decrement",icon:"remove",variant:"ghost"}),r.jsx(a,{slot:"increment",icon:"add",variant:"ghost"})]})]})}),args:{padding:"left"}},zr=["Primary","Loading","NumberInputWithSearch","NumberFieldWithButtons"];var s,c,d;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
