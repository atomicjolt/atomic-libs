import{j as r}from"./iframe-Bo9xiwL-.js";import{I as a}from"./IconButton.component-VFNqY6e1.js";import{d as y,R as L}from"./helpers-C4kCQ-u3.js";import{C as p}from"./ComboInput.component-B6061ZC_.js";import{M as v}from"./MaterialIcon.component-CCYJj4ZX.js";import{I as m}from"./Input.component-BeRvCyzN.js";import{N as C}from"./NumberField.component-BlqIksoV.js";import{G as N}from"./Group.component-D57cCLX3.js";import{T as S}from"./Text.component-BU8uQ5jF.js";import"./preload-helper-Dp1pzeXC.js";import"./BaseButton-DMq3r57k.js";import"./mixins-CHsKzAQl.js";import"./index-CqrU4GCL.js";import"./useObjectRef-DiUC--kx.js";import"./SSRProvider-eu_FXDRm.js";import"./useRenderProps-BnlTWYGw.js";import"./index-B_9Z6Wt9.js";import"./useFocusRing-aqU-DO8j.js";import"./useFocusable-DgXTnOD6.js";import"./useFocusWithin-CjccIMhh.js";import"./usePress-DRtqilon.js";import"./useButton-DXLq_q2O.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLink-B405196K.js";import"./Loading.context-9rk1PD52.js";import"./SpinnerLoader.component-DMevpmd9.js";import"./Spinner.component-Cz9Dkhn1.js";import"./ProgressCircle.component-iLrzvzYu.js";import"./useLabel-CFEzDy-f.js";import"./useLabels-UgNW6Qir.js";import"./useNumberFormatter-Bv5cI3Hx.js";import"./context-Bv5OJANc.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Loader.component-CZAx7Zis.js";import"./Flex.component-B_mOAHkw.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C4JLrpVy.js";import"./scale-CqCDTNu0.js";import"./Collection-C9Ob6ciQ.js";import"./ComboInput.context-D9fESPdS.js";import"./ComboInput.styles-CJ1o71UP.js";import"./SkeletonLoader.component-BmH0ZJBy.js";import"./Icons.styles-BvoOCAlB.js";import"./Input.context-CnXCntrJ.js";import"./displayName-CEXLPPBu.js";import"./useFormReset-Q-bRZBJ6.js";import"./useFormValidationState-CLVGCD1-.js";import"./useEvent-ClQgNHFx.js";import"./useTextField-CQ8NgYi8.js";import"./useField-SfFFnUxJ.js";import"./useFormValidation-jEfbY4dS.js";import"./useLocalizedStringFormatter-BjNPL43o.js";import"./useSpinButton-D97Di1PG.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./Field.styles-C5bpNeyC.js";import"./Provider-CbXv9H5K.js";import"./Label.context-DUudNa37.js";import"./Message.context-BKN4OQi9.js";import"./ErrorMessage.context-CzYFuD4E.js";import"./typography-DqSTiArL.js";const _r={title:"Fields/ComboInput",component:p,parameters:{layout:"centered"},argTypes:{...L,padding:{control:"select",options:["left","right","both"]},...y}},o={args:{children:[r.jsx(v,{icon:"search"},"icon"),r.jsx(m,{placeholder:"Search"},"actual-input")],padding:"both"}},t={args:{...o.args,isLoading:!0,loadingLabel:"Loading"}},i={render:n=>r.jsx(p,{...n}),args:{padding:"left",children:[r.jsx(m,{},"input"),r.jsx(S,{$size:"3",children:"/10"},"text"),r.jsx(a,{icon:"search",variant:"ghost"},"icon")]}},e={render:n=>r.jsx(C,{children:r.jsxs(p,{...n,children:[r.jsx(m,{}),r.jsxs(N,{children:[r.jsx(a,{slot:"decrement",icon:"remove",variant:"ghost"}),r.jsx(a,{slot:"increment",icon:"add",variant:"ghost"})]})]})}),args:{padding:"left"}},zr=["Primary","Loading","NumberInputWithSearch","NumberFieldWithButtons"];var s,c,d;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
