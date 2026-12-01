import{j as r}from"./iframe-H3WVD6uk.js";import{M as y}from"./MaterialIcon.component-Da9oeCz-.js";import{I as a}from"./IconButton.component-2GZSRuYC.js";import{d as L,R as v}from"./helpers-BnupucT2.js";import{C as p}from"./ComboInput.component-Bc2qI9u2.js";import{I as m}from"./Input.component-BKz1YqrY.js";import{N as C}from"./NumberField.component-BDxG2nuh.js";import{G as N}from"./Group.component-CM4qoUZr.js";import{T as S}from"./Text.component-BnPOvsud.js";import"./preload-helper-Dp1pzeXC.js";import"./useRenderProps-J9pgnvEn.js";import"./index-DrtVBOQt.js";import"./Icons.styles-D3IN7Y91.js";import"./useObjectRef-C_VEXxQR.js";import"./SSRProvider-DZakr_Zq.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFocusable-vH-qHYxm.js";import"./BaseButton-EUXC5BjT.js";import"./mixins-RfobH_1r.js";import"./index-Dap4XM0T.js";import"./useFocusRing-BgNVHkNx.js";import"./useFocusWithin-Cvc683vt.js";import"./usePress-Gn_2lxD0.js";import"./useButton-BpPo_shQ.js";import"./useLink-BV-bbI6Z.js";import"./Loading.context-DKyRGiaj.js";import"./SpinnerLoader.component-BbmRvW88.js";import"./Spinner.component-CJMb-skB.js";import"./ProgressCircle.component-C9P0AMBa.js";import"./useLabel-B6TEX3Sp.js";import"./useLabels-B68y2Hj4.js";import"./useNumberFormatter-XNnQxqDM.js";import"./context-BymdHnw9.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Loader.component-BWDQYNrM.js";import"./Flex.component-DlCLhnK-.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BNmLSqDt.js";import"./scale-CqCDTNu0.js";import"./Collection-LmDBjkX8.js";import"./ComboInput.context-B6a367wP.js";import"./ComboInput.styles-C7CsfnKb.js";import"./SkeletonLoader.component-sx5vvs6Q.js";import"./Input.context-C5R7eyFN.js";import"./displayName-CEXLPPBu.js";import"./fieldWrapperDOMProps-pNCNQgZe.js";import"./useFormReset-BsWVkIze.js";import"./useFormValidationState-BkhQNqRO.js";import"./useEvent-Dsy3yV_r.js";import"./useTextField-CJX9OztO.js";import"./useField-Yd8-hpIh.js";import"./useFormValidation-Ch9te8Ul.js";import"./useLocalizedStringFormatter-B0UkXcY0.js";import"./useSpinButton-Cmi5No2B.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./Field.styles-CKJLKjRH.js";import"./Provider-B7XdVQ13.js";import"./Label.context-CoTatNwu.js";import"./Message.context-AOIxCdNf.js";import"./ErrorMessage.context-C6F-o_1M.js";import"./typography-DqSTiArL.js";const zr={title:"Fields/ComboInput",component:p,parameters:{layout:"centered"},argTypes:{...v,padding:{control:"select",options:["left","right","both"]},...L}},o={args:{children:[r.jsx(y,{icon:"search"},"icon"),r.jsx(m,{placeholder:"Search"},"actual-input")],padding:"both"}},t={args:{...o.args,isLoading:!0,loadingLabel:"Loading"}},i={render:n=>r.jsx(p,{...n}),args:{padding:"left",children:[r.jsx(m,{},"input"),r.jsx(S,{$size:"3",children:"/10"},"text"),r.jsx(a,{icon:"search",variant:"ghost"},"icon")]}},e={render:n=>r.jsx(C,{children:r.jsxs(p,{...n,children:[r.jsx(m,{}),r.jsxs(N,{children:[r.jsx(a,{slot:"decrement",icon:"remove",variant:"ghost"}),r.jsx(a,{slot:"increment",icon:"add",variant:"ghost"})]})]})}),args:{padding:"left"}},Ar=["Primary","Loading","NumberInputWithSearch","NumberFieldWithButtons"];var s,c,d;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(j=(f=e.parameters)==null?void 0:f.docs)==null?void 0:j.source}}};export{t as Loading,e as NumberFieldWithButtons,i as NumberInputWithSearch,o as Primary,Ar as __namedExportsOrder,zr as default};
