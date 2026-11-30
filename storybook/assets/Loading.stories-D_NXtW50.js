import{r as C,j as e}from"./iframe-DgEIgRJL.js";import{N as T}from"./NumberInput.component-TBHVQaMc.js";import{$ as _}from"./VisuallyHidden-CO8s4oM6.js";import{L as q}from"./Loading.context-CtSbd-3c.js";import{u as A}from"./useRenderProps-iztx6gid.js";import{u as I}from"./useTranslations-xoheOTIR.js";import{T as m}from"./TextInput.component-DxRHtS6b.js";import{S as V}from"./SearchInput.component-aSiSRvk7.js";import{C as w}from"./CheckBox.component-AsDieIqg.js";import{B as P}from"./Button.component-DamaHZlo.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Biy0CUoC.js";import"./FloatingFieldInputWrapper-CbalMNfv.js";import"./Label.component-Bp5D33U1.js";import"./mixins-DwVyx3XF.js";import"./index-B3MjBKOG.js";import"./useObjectRef-Cymapdz8.js";import"./SSRProvider-DD5VVKJU.js";import"./Label.context-C-fp9Scu.js";import"./filterDOMProps-CeZl_uWj.js";import"./Message.component-Bj26TXOr.js";import"./Message.context-DgfoOAMw.js";import"./ErrorMessage.component-B3JiHyTY.js";import"./ErrorMessage.context-CLPxMDh4.js";import"./Inputs.styles-Bc8nNWxb.js";import"./ComboInput.styles-C0e6pS3d.js";import"./SkeletonLoader.component-DHinwNLD.js";import"./context-EXcZGYq1.js";import"./TextField.component-CFA_xwFn.js";import"./useTextField-DlwjZZY4.js";import"./useFocusable-BuTTYO6D.js";import"./useFormReset-DX5yk4RW.js";import"./useField-BLmb3nYo.js";import"./useLabel-C-7vBHBj.js";import"./useLabels-DIVqcXgp.js";import"./useFormValidation-NJeEYETr.js";import"./useFormValidationState-BntFNwru.js";import"./Field.styles-zcEPz4qu.js";import"./Provider-CM1m_3Po.js";import"./ComboInput.context-D6X7VxHr.js";import"./Input.context-DfqBIkHu.js";import"./TextArea.context-0yPoKa6j.js";import"./NumberField.component-Dn47WBqz.js";import"./displayName-CEXLPPBu.js";import"./useFocusWithin-DIW6wNL4.js";import"./usePress-BwDkhkxs.js";import"./useEvent-BJNsTYCQ.js";import"./useLocalizedStringFormatter-CCvumRy5.js";import"./useNumberFormatter-DZILMUMk.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-BdTsy2Us.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./BaseButton-yrWz_9zZ.js";import"./useFocusRing-BGbkkkuE.js";import"./useButton-DJxzHwCK.js";import"./useLink-B-5lFmx0.js";import"./SpinnerLoader.component-dTSh5ciI.js";import"./Loader.component-B99t_0s7.js";import"./Flex.component-DnI0BI93.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-CInm2FMM.js";import"./Spinner.component-BrFlUGtV.js";import"./ProgressCircle.component-CTdLpa3O.js";import"./colors-PU9nFmCW.js";import"./IconButton.component-DDZkRKxl.js";import"./MaterialIcon.component-I3-mJHvq.js";import"./Icons.styles-ic8cRInP.js";import"./ComboInput.component-BK8S7Yi_.js";import"./Input.component-DoX1M9ge.js";import"./Group.component-DSThNovD.js";import"./SearchField.component-B5BXHFB8.js";import"./useToggle-Dwpu1V9L.js";import"./RequiredMarker-BiEyJlkW.js";function i(t){const{isLoading:r,loadingLabel:l}=t,B=I(),p=C.useMemo(()=>({isLoading:r,loadingLabel:B("loading")}),[r,l]),d=A({componentClassName:"aje-loading",values:p,...t});return e.jsx(q.Provider,{value:p,children:e.jsxs("div",{...d,id:t.id,"aria-busy":r?"true":void 0,children:[e.jsx(_,{role:"status","aria-live":"polite",children:r?l:""}),d.children]})})}try{i.displayName="Loading",i.__docgenInfo={description:`Provides an ambient loading state to descendant components.
Any component that reads its loading state with \`useLoading\` will
pick this up unless it is given its own local loading props, which
take priority over the ambient state.`,displayName:"Loading",filePath:"/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Feedback/Loading/Loading.component.tsx",methods:[],props:{id:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"DomProps"}],description:"Unique id for the component",name:"id",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"DomProps"},required:!1,tags:{},type:{name:"string"}},className:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"PresentationProps"}],description:`Add classes to the root element of the component.
Refer to this for possible values: https://github.com/JedWatson/classnames#readme`,name:"className",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"PresentationProps"},required:!1,tags:{},type:{name:"Argument | Argument[]"}},isLoading:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"TypeLiteral"}],description:`When loading is true, the content will be replaced with a spinner.
When it is false, the content will be shown normally`,name:"isLoading",required:!1,tags:{},type:{name:"boolean"}},loadingLabel:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"TypeLiteral"}],description:"aria accessibility label to inform screen-readers that it is loading",name:"loadingLabel",required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}const ot={title:"Feedback/Loading",component:i,argTypes:{isLoading:{control:"boolean",description:"The ambient loading state. Descendants that read their loading state with `useLoading` (inputs, buttons, `LoadingStatus`…) show their loading state while it's true, unless they're given their own `isLoading`. Also sets `aria-busy` on the wrapper.",table:{category:"State"}},loadingLabel:{control:"text",description:'Announced to screen readers through a visually hidden status region while `isLoading` is true. Descendants don\'t receive it: they get the translated "loading" string instead.',table:{category:"State"}},children:{control:!1,description:"Content that shares the loading state."}}},o={args:{isLoading:!0,loadingLabel:"Loading",children:e.jsx(m,{label:"Name",placeholder:"Jane Doe"})}},n={args:{...o.args,isLoading:!1}},s={args:{isLoading:!0,loadingLabel:"Loading"},render:t=>e.jsxs(i,{...t,children:[e.jsx(P,{children:"Submit"}),e.jsx(w,{children:"Subscribe to updates"})]})},a={args:{isLoading:!0,loadingLabel:"Loading"},render:t=>e.jsxs(i,{...t,children:[e.jsx(m,{label:"Name",isRequired:!0}),e.jsx("br",{}),e.jsx(m,{label:"Email",isRequired:!0}),e.jsx("br",{}),e.jsx(T,{label:"Age",minValue:0,maxValue:120}),e.jsx("br",{}),e.jsx(V,{label:"Search contacts",onSubmit:()=>{}}),e.jsx("br",{}),e.jsx(w,{children:"Subscribe to updates"}),e.jsx("br",{}),e.jsx("br",{}),e.jsx(P,{children:"Save"})]})},it=["Primary","NotLoading","WrappingMultipleComponents","ExampleForm"];var c,g,u;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    isLoading: true,
    loadingLabel: "Loading",
    children: <TextInput label="Name" placeholder="Jane Doe" />
  }
}`,...(u=(g=o.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};var b,h,L;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isLoading: false
  }
}`,...(L=(h=n.parameters)==null?void 0:h.docs)==null?void 0:L.source}}};var f,x,y;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    isLoading: true,
    loadingLabel: "Loading"
  },
  render: args => <Loading {...args}>
      <Button>Submit</Button>
      <CheckBox>Subscribe to updates</CheckBox>
    </Loading>
}`,...(y=(x=s.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var j,S,N,k,v;a.parameters={...a.parameters,docs:{...(j=a.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    isLoading: true,
    loadingLabel: "Loading"
  },
  render: args => <Loading {...args}>
      <TextInput label="Name" isRequired />

      <br />

      <TextInput label="Email" isRequired />

      <br />

      <NumberInput label="Age" minValue={0} maxValue={120} />

      <br />

      <SearchInput label="Search contacts" onSubmit={() => {}} />

      <br />

      <CheckBox>Subscribe to updates</CheckBox>

      <br />
      <br />

      <Button>Save</Button>
    </Loading>
}`,...(N=(S=a.parameters)==null?void 0:S.docs)==null?void 0:N.source},description:{story:"A more realistic example: a form with several different field types, all wrapped\nin a single `Loading` provider. None of the fields are passed `isLoading` directly -\nthey all pick up the ambient state from context. Toggle the `isLoading` control to see every\nfield switch to its loading skeleton at once.",...(v=(k=a.parameters)==null?void 0:k.docs)==null?void 0:v.description}}};export{a as ExampleForm,n as NotLoading,o as Primary,s as WrappingMultipleComponents,it as __namedExportsOrder,ot as default};
