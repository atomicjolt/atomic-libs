import{r as C,j as e}from"./iframe-D0sFwd4Q.js";import{$ as T}from"./VisuallyHidden-BwnkY_fr.js";import{L as _}from"./Loading.context-CB0ZnGBr.js";import{u as q}from"./useRenderProps-BpXcgCx_.js";import{u as A}from"./useTranslations-C-RBDdwx.js";import{T as m}from"./TextInput.component-BCqHePVs.js";import{N as I}from"./NumberInput.component-CaHK_GHy.js";import{S as V}from"./SearchInput.component-C1Esfn88.js";import{C as w}from"./CheckBox.component-vz1NkqOj.js";import{B as P}from"./Button.component-BvKgRIaP.js";import"./preload-helper-Dp1pzeXC.js";import"./useObjectRef-B8wPKGbw.js";import"./SSRProvider-BapxASXZ.js";import"./useFocusWithin-bE1tGCOZ.js";import"./useFocusable-ACmZm6Qh.js";import"./usePress-B1nXpcjU.js";import"./index-DbsiEl6S.js";import"./useLocalizedStringFormatter-DZIVTt4G.js";import"./context-AWuOsNBq.js";import"./Inputs.styles-CITBURL7.js";import"./mixins-DOXUOub5.js";import"./ComboInput.styles-Bc1ZifMS.js";import"./SkeletonLoader.component-0VMIsDgx.js";import"./TextField.component-Bkvc1wKO.js";import"./useTextField-Bve5lzxG.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFormReset-BvMsyUND.js";import"./useField-B5HMPDi_.js";import"./useLabel-BP6BYAUm.js";import"./useLabels-DkTDneLt.js";import"./useFormValidation-DEEmrAoZ.js";import"./useFormValidationState-BPG-OeRm.js";import"./Field.styles-GdYqUbjY.js";import"./Provider-PDbhjlwx.js";import"./Label.context-CnfxrhC7.js";import"./index-CVbAdm-P.js";import"./Message.context-Cdkonz1G.js";import"./ErrorMessage.context-BgKAmOe7.js";import"./ComboInput.context-BrsZ5B29.js";import"./Input.context-DT1mUpsd.js";import"./TextArea.context-BFAP78eW.js";import"./NumberField.component-B6PWuqVV.js";import"./displayName-CEXLPPBu.js";import"./useEvent-DAt_CJk_.js";import"./useNumberFormatter-DNDP1Tds.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-D3IWPaid.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./BaseButton--MaDCgqN.js";import"./useFocusRing-D4iHP4dN.js";import"./useButton-DAo7xOF7.js";import"./useLink-DAmEzTMr.js";import"./SpinnerLoader.component-CO_9HbZN.js";import"./Loader.component-BgWK-fUp.js";import"./Flex.component-qkjff6QG.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C6ui6b9c.js";import"./Spinner.component-DNru7fmM.js";import"./ProgressCircle.component-Cegrz8g-.js";import"./colors-PU9nFmCW.js";import"./IconButton.component-CaM8X-rQ.js";import"./MaterialIcon.component-D5LmHG_A.js";import"./Icons.styles-DO8YejdD.js";import"./FloatingFieldInputWrapper-Bb7UCZ9U.js";import"./Label.component-D27nUpTN.js";import"./Message.component-DHu9VfZ5.js";import"./ErrorMessage.component-Du_z71DU.js";import"./Input.component-BexraM6t.js";import"./ComboInput.component-Do09UtX5.js";import"./Group.component-Dsh4Hkss.js";import"./SearchField.component-DvA6L1nE.js";import"./useToggle-CkHZMhHv.js";import"./RequiredMarker-CcNWZN9P.js";function i(t){const{isLoading:r,loadingLabel:l}=t,B=A(),p=C.useMemo(()=>({isLoading:r,loadingLabel:B("loading")}),[r,l]),d=q({componentClassName:"aje-loading",values:p,...t});return e.jsx(_.Provider,{value:p,children:e.jsxs("div",{...d,id:t.id,"aria-busy":r?"true":void 0,children:[e.jsx(T,{role:"status","aria-live":"polite",children:r?l:""}),d.children]})})}try{i.displayName="Loading",i.__docgenInfo={description:`Provides an ambient loading state to descendant components.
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
