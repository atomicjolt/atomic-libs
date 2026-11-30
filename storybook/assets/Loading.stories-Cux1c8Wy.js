import{r as C,j as e}from"./iframe-Bo9xiwL-.js";import{$ as T}from"./VisuallyHidden-BPl4VZ5O.js";import{L as _}from"./Loading.context-9rk1PD52.js";import{u as q}from"./useRenderProps-BnlTWYGw.js";import{u as A}from"./useTranslations-C4cInYxB.js";import{T as m}from"./TextInput.component-DxK1vDMa.js";import{N as I}from"./NumberInput.component-qQMuvk_x.js";import{S as V}from"./SearchInput.component-DaquS59W.js";import{C as w}from"./CheckBox.component-CQOjQ1Tl.js";import{B as P}from"./Button.component-C7v56exC.js";import"./preload-helper-Dp1pzeXC.js";import"./useObjectRef-DiUC--kx.js";import"./SSRProvider-eu_FXDRm.js";import"./useFocusWithin-CjccIMhh.js";import"./useFocusable-DgXTnOD6.js";import"./usePress-DRtqilon.js";import"./index-B_9Z6Wt9.js";import"./useLocalizedStringFormatter-BjNPL43o.js";import"./context-Bv5OJANc.js";import"./Inputs.styles-BXyGmBeD.js";import"./mixins-CHsKzAQl.js";import"./ComboInput.styles-CJ1o71UP.js";import"./SkeletonLoader.component-BmH0ZJBy.js";import"./TextField.component-U0t2scLp.js";import"./useTextField-CQ8NgYi8.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFormReset-Q-bRZBJ6.js";import"./useField-SfFFnUxJ.js";import"./useLabel-CFEzDy-f.js";import"./useLabels-UgNW6Qir.js";import"./useFormValidation-jEfbY4dS.js";import"./useFormValidationState-CLVGCD1-.js";import"./Field.styles-C5bpNeyC.js";import"./Provider-CbXv9H5K.js";import"./Label.context-DUudNa37.js";import"./index-CqrU4GCL.js";import"./Message.context-BKN4OQi9.js";import"./ErrorMessage.context-CzYFuD4E.js";import"./ComboInput.context-D9fESPdS.js";import"./Input.context-CnXCntrJ.js";import"./TextArea.context-Bcxj6dlK.js";import"./NumberField.component-BlqIksoV.js";import"./displayName-CEXLPPBu.js";import"./useEvent-ClQgNHFx.js";import"./useNumberFormatter-Bv5cI3Hx.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-D97Di1PG.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./BaseButton-DMq3r57k.js";import"./useFocusRing-aqU-DO8j.js";import"./useButton-DXLq_q2O.js";import"./useLink-B405196K.js";import"./SpinnerLoader.component-DMevpmd9.js";import"./Spinner.component-Cz9Dkhn1.js";import"./ProgressCircle.component-iLrzvzYu.js";import"./colors-PU9nFmCW.js";import"./Loader.component-CZAx7Zis.js";import"./Flex.component-B_mOAHkw.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C4JLrpVy.js";import"./IconButton.component-VFNqY6e1.js";import"./MaterialIcon.component-CCYJj4ZX.js";import"./Icons.styles-BvoOCAlB.js";import"./FloatingFieldInputWrapper-g2nobJrW.js";import"./Label.component-BGLzCBRp.js";import"./Message.component-Dh13QLZR.js";import"./ErrorMessage.component-weib-r9d.js";import"./Input.component-BeRvCyzN.js";import"./ComboInput.component-B6061ZC_.js";import"./Group.component-D57cCLX3.js";import"./SearchField.component-C3xSWCv-.js";import"./useToggle-DY2ylvt-.js";import"./RequiredMarker-CPMAB5E_.js";function i(t){const{isLoading:r,loadingLabel:l}=t,B=A(),p=C.useMemo(()=>({isLoading:r,loadingLabel:B("loading")}),[r,l]),d=q({componentClassName:"aje-loading",values:p,...t});return e.jsx(_.Provider,{value:p,children:e.jsxs("div",{...d,id:t.id,"aria-busy":r?"true":void 0,children:[e.jsx(T,{role:"status","aria-live":"polite",children:r?l:""}),d.children]})})}try{i.displayName="Loading",i.__docgenInfo={description:`Provides an ambient loading state to descendant components.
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
