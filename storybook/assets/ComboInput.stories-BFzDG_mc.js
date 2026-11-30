import{j as r}from"./iframe-BmxXzLjA.js";import{I as a}from"./IconButton.component-NC7ePSfZ.js";import{T as y}from"./Text.component-CJ6Wy1CK.js";import{d as L,R as v}from"./helpers-bINrIqMt.js";import{C as p}from"./ComboInput.component-Bvi344kC.js";import{M as C}from"./MaterialIcon.component-Dh0g0baU.js";import{I as m}from"./Input.component-BeMy49A2.js";import{N}from"./NumberField.component-DSMOOobM.js";import{G as S}from"./Group.component-CEx2Dq6n.js";import"./preload-helper-Dp1pzeXC.js";import"./BaseButton-c5DGRfG4.js";import"./mixins-Barr6aQo.js";import"./index-DdSpldO2.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./useRenderProps-DfXVZoG_.js";import"./index-SUrrfnhQ.js";import"./useFocusRing-Dxz801rF.js";import"./useFocusable-Dk29lQ-w.js";import"./useFocusWithin-RYnZiRt7.js";import"./usePress-C4OWLSpL.js";import"./useButton-B9gm0zNa.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLink-hfX5F6AU.js";import"./Loading.context-XOQ_jTL5.js";import"./SpinnerLoader.component-C3q-Ypbk.js";import"./Loader.component-CCwa-TX9.js";import"./Flex.component-BNRMpBVI.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BD7JNrhN.js";import"./Spinner.component-D91oQfaZ.js";import"./ProgressCircle.component-BkgeZs3a.js";import"./useLabel-BmyKd_4x.js";import"./useLabels-DHXi0b3v.js";import"./useNumberFormatter-C9pk7dwF.js";import"./context-BYfezJFk.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./typography-DqSTiArL.js";import"./scale-CqCDTNu0.js";import"./Collection-CtVnpjB8.js";import"./ComboInput.context-Cb49U7Pl.js";import"./ComboInput.styles-Dc0m6uMF.js";import"./SkeletonLoader.component-Bvx70x6W.js";import"./Icons.styles-5QjWkmnH.js";import"./Input.context-COBz_fB8.js";import"./displayName-CEXLPPBu.js";import"./useFormReset-DmGtoM70.js";import"./useFormValidationState-CND9Q5h4.js";import"./useEvent-B5l1rQIz.js";import"./useTextField-ByTrSx62.js";import"./useField-DR_Z6emy.js";import"./useFormValidation-ExLGNcQ_.js";import"./useLocalizedStringFormatter-BVVXrs4I.js";import"./useSpinButton-D-E7dm27.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./Field.styles-B1Ki8z6f.js";import"./Provider-Uyn0DCoq.js";import"./Label.context-CYg4k1GA.js";import"./Message.context-CrPUzt6h.js";import"./ErrorMessage.context-CtBO6fZA.js";const _r={title:"Fields/ComboInput",component:p,parameters:{layout:"centered"},argTypes:{...v,padding:{control:"select",options:["left","right","both"]},...L}},o={args:{children:[r.jsx(C,{icon:"search"},"icon"),r.jsx(m,{placeholder:"Search"},"actual-input")],padding:"both"}},t={args:{...o.args,isLoading:!0,loadingLabel:"Loading"}},i={render:n=>r.jsx(p,{...n}),args:{padding:"left",children:[r.jsx(m,{},"input"),r.jsx(y,{$size:"3",children:"/10"},"text"),r.jsx(a,{icon:"search",variant:"ghost"},"icon")]}},e={render:n=>r.jsx(N,{children:r.jsxs(p,{...n,children:[r.jsx(m,{}),r.jsxs(S,{children:[r.jsx(a,{slot:"decrement",icon:"remove",variant:"ghost"}),r.jsx(a,{slot:"increment",icon:"add",variant:"ghost"})]})]})}),args:{padding:"left"}},zr=["Primary","Loading","NumberInputWithSearch","NumberFieldWithButtons"];var s,c,d;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
