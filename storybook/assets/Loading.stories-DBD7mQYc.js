import{r as C,j as e}from"./iframe-BmxXzLjA.js";import{$ as T}from"./VisuallyHidden-D2XIvKrz.js";import{L as _}from"./Loading.context-XOQ_jTL5.js";import{u as q}from"./useRenderProps-DfXVZoG_.js";import{u as A}from"./useTranslations-Bc6HS-kU.js";import{T as m}from"./TextInput.component-BmgFypw4.js";import{N as I}from"./NumberInput.component-DHg8EbA0.js";import{S as V}from"./SearchInput.component-2uvqI3Sj.js";import{C as w}from"./CheckBox.component-Bl32Rjeo.js";import{B as P}from"./Button.component-DqWvRjgw.js";import"./preload-helper-Dp1pzeXC.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./useFocusWithin-RYnZiRt7.js";import"./useFocusable-Dk29lQ-w.js";import"./usePress-C4OWLSpL.js";import"./index-SUrrfnhQ.js";import"./useLocalizedStringFormatter-BVVXrs4I.js";import"./context-BYfezJFk.js";import"./Inputs.styles-DDzFOODA.js";import"./mixins-Barr6aQo.js";import"./ComboInput.styles-Dc0m6uMF.js";import"./SkeletonLoader.component-Bvx70x6W.js";import"./TextField.component-RGX1INNe.js";import"./useTextField-ByTrSx62.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFormReset-DmGtoM70.js";import"./useField-DR_Z6emy.js";import"./useLabel-BmyKd_4x.js";import"./useLabels-DHXi0b3v.js";import"./useFormValidation-ExLGNcQ_.js";import"./useFormValidationState-CND9Q5h4.js";import"./Field.styles-B1Ki8z6f.js";import"./Provider-Uyn0DCoq.js";import"./Label.context-CYg4k1GA.js";import"./index-DdSpldO2.js";import"./Message.context-CrPUzt6h.js";import"./ErrorMessage.context-CtBO6fZA.js";import"./ComboInput.context-Cb49U7Pl.js";import"./Input.context-COBz_fB8.js";import"./TextArea.context-BwN8EQIF.js";import"./NumberField.component-DSMOOobM.js";import"./displayName-CEXLPPBu.js";import"./useEvent-B5l1rQIz.js";import"./useNumberFormatter-C9pk7dwF.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-D-E7dm27.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./BaseButton-c5DGRfG4.js";import"./useFocusRing-Dxz801rF.js";import"./useButton-B9gm0zNa.js";import"./useLink-hfX5F6AU.js";import"./SpinnerLoader.component-C3q-Ypbk.js";import"./Loader.component-CCwa-TX9.js";import"./Flex.component-BNRMpBVI.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BD7JNrhN.js";import"./Spinner.component-D91oQfaZ.js";import"./ProgressCircle.component-BkgeZs3a.js";import"./colors-PU9nFmCW.js";import"./IconButton.component-NC7ePSfZ.js";import"./MaterialIcon.component-Dh0g0baU.js";import"./Icons.styles-5QjWkmnH.js";import"./FloatingFieldInputWrapper-BzplDX39.js";import"./Label.component-Dzhie5dO.js";import"./Message.component-C2UYzW3H.js";import"./ErrorMessage.component-BdX3QZl9.js";import"./Input.component-BeMy49A2.js";import"./ComboInput.component-Bvi344kC.js";import"./Group.component-CEx2Dq6n.js";import"./SearchField.component-CT7ZAs5i.js";import"./useToggle-DlCKqRVy.js";import"./RequiredMarker-BikYfL0u.js";function i(t){const{isLoading:r,loadingLabel:l}=t,B=A(),p=C.useMemo(()=>({isLoading:r,loadingLabel:B("loading")}),[r,l]),d=q({componentClassName:"aje-loading",values:p,...t});return e.jsx(_.Provider,{value:p,children:e.jsxs("div",{...d,id:t.id,"aria-busy":r?"true":void 0,children:[e.jsx(T,{role:"status","aria-live":"polite",children:r?l:""}),d.children]})})}try{i.displayName="Loading",i.__docgenInfo={description:`Provides an ambient loading state to descendant components.
Any component that reads its loading state with \`useLoading\` will
pick this up unless it is given its own local loading props, which
take priority over the ambient state.`,displayName:"Loading",filePath:"/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Feedback/Loading/Loading.component.tsx",methods:[],props:{id:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"DomProps"}],description:"Unique id for the component",name:"id",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"DomProps"},required:!1,tags:{},type:{name:"string"}},className:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"PresentationProps"}],description:`Add classes to the root element of the component.
Refer to this for possible values: https://github.com/JedWatson/classnames#readme`,name:"className",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"PresentationProps"},required:!1,tags:{},type:{name:"Argument | Argument[]"}},isLoading:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"TypeLiteral"}],description:`When loading is true, the content will be replaced with a spinner.
When it is false, the content will be shown normally`,name:"isLoading",required:!1,tags:{},type:{name:"boolean"}},loadingLabel:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"TypeLiteral"}],description:"aria accessibility label to inform screen-readers that it is loading",name:"loadingLabel",required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}const ot={title:"Feedback/Loading",component:i,argTypes:{isLoading:{control:"boolean",description:"The ambient loading state. Descendants that read their loading state with `useLoading` (inputs, buttons, `LoadingStatus`…) show their loading state while it's true, unless they're given their own `isLoading`. Also sets `aria-busy` on the wrapper.",table:{category:"State"}},loadingLabel:{control:"text",description:'Announced to screen readers through a visually hidden status region while `isLoading` is true. Descendants don\'t receive it: they get the translated "loading" string instead.',table:{category:"State"}},children:{control:!1,description:"Content that shares the loading state."}}},o={args:{isLoading:!0,loadingLabel:"Loading",children:e.jsx(m,{label:"Name",placeholder:"Jane Doe"})}},n={args:{...o.args,isLoading:!1}},s={args:{isLoading:!0,loadingLabel:"Loading"},render:t=>e.jsxs(i,{...t,children:[e.jsx(P,{children:"Submit"}),e.jsx(w,{children:"Subscribe to updates"})]})},a={args:{isLoading:!0,loadingLabel:"Loading"},render:t=>e.jsxs(i,{...t,children:[e.jsx(m,{label:"Name",isRequired:!0}),e.jsx("br",{}),e.jsx(m,{label:"Email",isRequired:!0}),e.jsx("br",{}),e.jsx(I,{label:"Age",minValue:0,maxValue:120}),e.jsx("br",{}),e.jsx(V,{label:"Search contacts",onSubmit:()=>{}}),e.jsx("br",{}),e.jsx(w,{children:"Subscribe to updates"}),e.jsx("br",{}),e.jsx("br",{}),e.jsx(P,{children:"Save"})]})},it=["Primary","NotLoading","WrappingMultipleComponents","ExampleForm"];var c,g,u;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
