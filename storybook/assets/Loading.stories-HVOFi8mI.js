import{r as C,j as e}from"./iframe-H3WVD6uk.js";import{$ as T}from"./VisuallyHidden-DYze_nox.js";import{L as _}from"./Loading.context-DKyRGiaj.js";import{u as q}from"./useRenderProps-J9pgnvEn.js";import{u as A}from"./useTranslations-BvDVUcKe.js";import{T as m}from"./TextInput.component-BSO6n3zk.js";import{N as I}from"./NumberInput.component--td0ifFB.js";import{S as V}from"./SearchInput.component-DImVnJCj.js";import{C as w}from"./CheckBox.component-BimoHa1y.js";import{B as P}from"./Button.component-BjqYmABa.js";import"./preload-helper-Dp1pzeXC.js";import"./useObjectRef-C_VEXxQR.js";import"./SSRProvider-DZakr_Zq.js";import"./useFocusWithin-Cvc683vt.js";import"./useFocusable-vH-qHYxm.js";import"./usePress-Gn_2lxD0.js";import"./index-DrtVBOQt.js";import"./useLocalizedStringFormatter-B0UkXcY0.js";import"./context-BymdHnw9.js";import"./Inputs.styles-CoRRLX9N.js";import"./mixins-RfobH_1r.js";import"./ComboInput.styles-C7CsfnKb.js";import"./SkeletonLoader.component-sx5vvs6Q.js";import"./TextField.component-DeKogy4C.js";import"./useTextField-CJX9OztO.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFormReset-BsWVkIze.js";import"./useField-Yd8-hpIh.js";import"./useLabel-B6TEX3Sp.js";import"./useLabels-B68y2Hj4.js";import"./useFormValidation-Ch9te8Ul.js";import"./useFormValidationState-BkhQNqRO.js";import"./Field.styles-CKJLKjRH.js";import"./Provider-B7XdVQ13.js";import"./fieldWrapperDOMProps-pNCNQgZe.js";import"./Label.context-CoTatNwu.js";import"./index-Dap4XM0T.js";import"./Message.context-AOIxCdNf.js";import"./ErrorMessage.context-C6F-o_1M.js";import"./ComboInput.context-B6a367wP.js";import"./Input.context-C5R7eyFN.js";import"./TextArea.context-CUIlPN4-.js";import"./NumberField.component-BDxG2nuh.js";import"./displayName-CEXLPPBu.js";import"./useEvent-Dsy3yV_r.js";import"./useNumberFormatter-XNnQxqDM.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-Cmi5No2B.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./BaseButton-EUXC5BjT.js";import"./useFocusRing-BgNVHkNx.js";import"./useButton-BpPo_shQ.js";import"./useLink-BV-bbI6Z.js";import"./SpinnerLoader.component-BbmRvW88.js";import"./Spinner.component-CJMb-skB.js";import"./ProgressCircle.component-C9P0AMBa.js";import"./colors-PU9nFmCW.js";import"./Loader.component-BWDQYNrM.js";import"./Flex.component-DlCLhnK-.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BNmLSqDt.js";import"./IconButton.component-2GZSRuYC.js";import"./MaterialIcon.component-Da9oeCz-.js";import"./Icons.styles-D3IN7Y91.js";import"./FloatingFieldInputWrapper-V4k1NNAP.js";import"./Label.component-BcKyEU-E.js";import"./Message.component-qNjEZmW9.js";import"./ErrorMessage.component-CownkKjY.js";import"./Input.component-BKz1YqrY.js";import"./ComboInput.component-Bc2qI9u2.js";import"./Group.component-CM4qoUZr.js";import"./SearchField.component-C-izXWI_.js";import"./useToggle-DE0WLVtC.js";import"./RequiredMarker-CG5_FdQ2.js";function i(t){const{isLoading:r,loadingLabel:l}=t,B=A(),p=C.useMemo(()=>({isLoading:r,loadingLabel:B("loading")}),[r,l]),d=q({componentClassName:"aje-loading",values:p,...t});return e.jsx(_.Provider,{value:p,children:e.jsxs("div",{...d,id:t.id,"aria-busy":r?"true":void 0,children:[e.jsx(T,{role:"status","aria-live":"polite",children:r?l:""}),d.children]})})}try{i.displayName="Loading",i.__docgenInfo={description:`Provides an ambient loading state to descendant components.
Any component that reads its loading state with \`useLoading\` will
pick this up unless it is given its own local loading props, which
take priority over the ambient state.`,displayName:"Loading",filePath:"/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Feedback/Loading/Loading.component.tsx",methods:[],props:{id:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"DomProps"}],description:"Unique id for the component",name:"id",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"DomProps"},required:!1,tags:{},type:{name:"string"}},className:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"PresentationProps"}],description:`Add classes to the root element of the component.
Refer to this for possible values: https://github.com/JedWatson/classnames#readme`,name:"className",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"PresentationProps"},required:!1,tags:{},type:{name:"Argument | Argument[]"}},isLoading:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"TypeLiteral"}],description:`When loading is true, the content will be replaced with a spinner.
When it is false, the content will be shown normally`,name:"isLoading",required:!1,tags:{},type:{name:"boolean"}},loadingLabel:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/common.ts",name:"TypeLiteral"}],description:"aria accessibility label to inform screen-readers that it is loading",name:"loadingLabel",required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}const it={title:"Feedback/Loading",component:i,argTypes:{isLoading:{control:"boolean",description:"The ambient loading state. Descendants that read their loading state with `useLoading` (inputs, buttons, `LoadingStatus`…) show their loading state while it's true, unless they're given their own `isLoading`. Also sets `aria-busy` on the wrapper.",table:{category:"State"}},loadingLabel:{control:"text",description:'Announced to screen readers through a visually hidden status region while `isLoading` is true. Descendants don\'t receive it: they get the translated "loading" string instead.',table:{category:"State"}},children:{control:!1,description:"Content that shares the loading state."}}},o={args:{isLoading:!0,loadingLabel:"Loading",children:e.jsx(m,{label:"Name",placeholder:"Jane Doe"})}},n={args:{...o.args,isLoading:!1}},s={args:{isLoading:!0,loadingLabel:"Loading"},render:t=>e.jsxs(i,{...t,children:[e.jsx(P,{children:"Submit"}),e.jsx(w,{children:"Subscribe to updates"})]})},a={args:{isLoading:!0,loadingLabel:"Loading"},render:t=>e.jsxs(i,{...t,children:[e.jsx(m,{label:"Name",isRequired:!0}),e.jsx("br",{}),e.jsx(m,{label:"Email",isRequired:!0}),e.jsx("br",{}),e.jsx(I,{label:"Age",minValue:0,maxValue:120}),e.jsx("br",{}),e.jsx(V,{label:"Search contacts",onSubmit:()=>{}}),e.jsx("br",{}),e.jsx(w,{children:"Subscribe to updates"}),e.jsx("br",{}),e.jsx("br",{}),e.jsx(P,{children:"Save"})]})},rt=["Primary","NotLoading","WrappingMultipleComponents","ExampleForm"];var c,g,u;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(N=(S=a.parameters)==null?void 0:S.docs)==null?void 0:N.source},description:{story:"A more realistic example: a form with several different field types, all wrapped\nin a single `Loading` provider. None of the fields are passed `isLoading` directly -\nthey all pick up the ambient state from context. Toggle the `isLoading` control to see every\nfield switch to its loading skeleton at once.",...(v=(k=a.parameters)==null?void 0:k.docs)==null?void 0:v.description}}};export{a as ExampleForm,n as NotLoading,o as Primary,s as WrappingMultipleComponents,rt as __namedExportsOrder,it as default};
