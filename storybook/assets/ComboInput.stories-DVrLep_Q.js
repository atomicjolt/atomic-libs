import{j as r}from"./iframe-D0sFwd4Q.js";import{I as a}from"./IconButton.component-CaM8X-rQ.js";import{d as y,R as L}from"./helpers-DzPrqJf5.js";import{C as p}from"./ComboInput.component-Do09UtX5.js";import{M as v}from"./MaterialIcon.component-D5LmHG_A.js";import{I as m}from"./Input.component-BexraM6t.js";import{N as C}from"./NumberField.component-B6PWuqVV.js";import{G as N}from"./Group.component-Dsh4Hkss.js";import{T as S}from"./Text.component-BO2vw686.js";import"./preload-helper-Dp1pzeXC.js";import"./BaseButton--MaDCgqN.js";import"./mixins-DOXUOub5.js";import"./index-CVbAdm-P.js";import"./useObjectRef-B8wPKGbw.js";import"./SSRProvider-BapxASXZ.js";import"./useRenderProps-BpXcgCx_.js";import"./index-DbsiEl6S.js";import"./useFocusRing-D4iHP4dN.js";import"./useFocusable-ACmZm6Qh.js";import"./useFocusWithin-bE1tGCOZ.js";import"./usePress-B1nXpcjU.js";import"./useButton-DAo7xOF7.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLink-DAmEzTMr.js";import"./Loading.context-CB0ZnGBr.js";import"./SpinnerLoader.component-CO_9HbZN.js";import"./Loader.component-BgWK-fUp.js";import"./Flex.component-qkjff6QG.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C6ui6b9c.js";import"./Spinner.component-DNru7fmM.js";import"./ProgressCircle.component-Cegrz8g-.js";import"./useLabel-BP6BYAUm.js";import"./useLabels-DkTDneLt.js";import"./useNumberFormatter-DNDP1Tds.js";import"./context-AWuOsNBq.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./scale-CqCDTNu0.js";import"./Collection-D5sVd7gR.js";import"./ComboInput.context-BrsZ5B29.js";import"./ComboInput.styles-Bc1ZifMS.js";import"./SkeletonLoader.component-0VMIsDgx.js";import"./Icons.styles-DO8YejdD.js";import"./Input.context-DT1mUpsd.js";import"./displayName-CEXLPPBu.js";import"./useFormReset-BvMsyUND.js";import"./useFormValidationState-BPG-OeRm.js";import"./useEvent-DAt_CJk_.js";import"./useTextField-Bve5lzxG.js";import"./useField-B5HMPDi_.js";import"./useFormValidation-DEEmrAoZ.js";import"./useLocalizedStringFormatter-DZIVTt4G.js";import"./useSpinButton-D3IWPaid.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./Field.styles-GdYqUbjY.js";import"./Provider-PDbhjlwx.js";import"./Label.context-CnfxrhC7.js";import"./Message.context-Cdkonz1G.js";import"./ErrorMessage.context-BgKAmOe7.js";import"./typography-DqSTiArL.js";const _r={title:"Fields/ComboInput",component:p,parameters:{layout:"centered"},argTypes:{...L,padding:{control:"select",options:["left","right","both"]},...y}},o={args:{children:[r.jsx(v,{icon:"search"},"icon"),r.jsx(m,{placeholder:"Search"},"actual-input")],padding:"both"}},t={args:{...o.args,isLoading:!0,loadingLabel:"Loading"}},i={render:n=>r.jsx(p,{...n}),args:{padding:"left",children:[r.jsx(m,{},"input"),r.jsx(S,{$size:"3",children:"/10"},"text"),r.jsx(a,{icon:"search",variant:"ghost"},"icon")]}},e={render:n=>r.jsx(C,{children:r.jsxs(p,{...n,children:[r.jsx(m,{}),r.jsxs(N,{children:[r.jsx(a,{slot:"decrement",icon:"remove",variant:"ghost"}),r.jsx(a,{slot:"increment",icon:"add",variant:"ghost"})]})]})}),args:{padding:"left"}},zr=["Primary","Loading","NumberInputWithSearch","NumberFieldWithButtons"];var s,c,d;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
