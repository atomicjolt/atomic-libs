import{r as C,j as e}from"./iframe-ec9B4GQv.js";import{$ as T}from"./VisuallyHidden-BP0Tj2h0.js";import{L as _}from"./Loading.context-DmqOMZp-.js";import{u as q}from"./useRenderProps-Bc8VOaF3.js";import{u as A}from"./useTranslations-CQCM_Z22.js";import{T as m}from"./TextInput.component-CG9gcTgr.js";import{N as I}from"./NumberInput.component-C9FUL5_Y.js";import{S as V}from"./SearchInput.component-BD4Wimjr.js";import{C as w}from"./CheckBox.component-CO5yKrtm.js";import{B as P}from"./Button.component-Cdg_qgdT.js";import"./preload-helper-Dp1pzeXC.js";import"./useObjectRef-BWKPmz46.js";import"./SSRProvider-DOF0XmQ2.js";import"./useFocusWithin-Clk-oMPR.js";import"./useFocusable-kqOf9hCg.js";import"./usePress-CYHIjFyA.js";import"./index-CBjKvOJ2.js";import"./useLocalizedStringFormatter-mjH2n0Qf.js";import"./context-DbTLF7vv.js";import"./Inputs.styles-Btb2mM_7.js";import"./mixins-hFhjTf_P.js";import"./ComboInput.styles-DRQvl9Rq.js";import"./SkeletonLoader.component-Bp3oBFxf.js";import"./TextField.component-DPze_S85.js";import"./useTextField-BUTaw4QC.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFormReset-D3xQQA4i.js";import"./useField-Br0zVbKQ.js";import"./useLabel-CwEQBRol.js";import"./useLabels-BYAFS1HK.js";import"./useFormValidation-DMRbl_rY.js";import"./useFormValidationState-CVvstOyq.js";import"./Field.styles-B4oxEiA3.js";import"./Provider-C7jzY-D7.js";import"./Label.context-C39nZnWs.js";import"./index-BF9GtI8q.js";import"./Message.context-CibTWmU1.js";import"./ErrorMessage.context-By2FGbH6.js";import"./ComboInput.context-Bf3raRbZ.js";import"./Input.context-C1rrh4ye.js";import"./TextArea.context-Bs5VoUHS.js";import"./NumberField.component-CfutYqKH.js";import"./displayName-CEXLPPBu.js";import"./useEvent-CuPcWaY2.js";import"./useNumberFormatter-Co6uPhD7.js";import"./NumberFormatter-DNR9MAW-.js";import"./useSpinButton-DoB9gcse.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./BaseButton-CfIOhegq.js";import"./useFocusRing-CNWKjXiJ.js";import"./useButton-Ogjlf_JQ.js";import"./useLink-BBvlQ6Mc.js";import"./SpinnerLoader.component-B9WfDeUf.js";import"./Loader.component-DEgh0XB8.js";import"./Flex.component-oSndixDD.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-D-ZhrqG3.js";import"./Spinner.component-Bl7NhJPV.js";import"./ProgressCircle.component-BnzjFWTs.js";import"./colors-PU9nFmCW.js";import"./IconButton.component-CAe5SA8p.js";import"./MaterialIcon.component-DIzBeq7t.js";import"./Icons.styles-lAUpXTeI.js";import"./FloatingFieldInputWrapper-DRWTp39q.js";import"./Label.component-CkySeA_g.js";import"./Message.component-CmEqvEoN.js";import"./ErrorMessage.component-BGMmORXH.js";import"./Input.component-CItJJhkD.js";import"./ComboInput.component-D5R0vSKG.js";import"./Group.component-AkCUpnNJ.js";import"./SearchField.component-fAyKPMWc.js";import"./useToggle-DLP_UAcF.js";import"./RequiredMarker-Bnv7VEu5.js";function i(t){const{isLoading:r,loadingLabel:l}=t,B=A(),p=C.useMemo(()=>({isLoading:r,loadingLabel:B("loading")}),[r,l]),d=q({componentClassName:"aje-loading",values:p,...t});return e.jsx(_.Provider,{value:p,children:e.jsxs("div",{...d,id:t.id,"aria-busy":r?"true":void 0,children:[e.jsx(T,{role:"status","aria-live":"polite",children:r?l:""}),d.children]})})}try{i.displayName="Loading",i.__docgenInfo={description:`Provides an ambient loading state to descendant components.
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
