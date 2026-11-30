import{x as E,j as e}from"./iframe-DgEIgRJL.js";import{d as G,a as j,I}from"./helpers-DY66x9ht.js";import{C as i}from"./Chip.component-C5FU-Fuh.js";import{C as O}from"./ChipGroup.component-s3xCHln0.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-XTs81Cnz.js";import"./useFocusable-BuTTYO6D.js";import"./useObjectRef-Cymapdz8.js";import"./SSRProvider-DD5VVKJU.js";import"./filterDOMProps-CeZl_uWj.js";import"./useSelectableList-WoQ4il3X.js";import"./useSelectableItem-71VwbIvQ.js";import"./usePress-BwDkhkxs.js";import"./useEvent-BJNsTYCQ.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-BwKq_1OF.js";import"./context-EXcZGYq1.js";import"./useDescription-V1Qi_xcy.js";import"./DOMLayoutDelegate-D4fxJCyC.js";import"./useCollator-LNMnIoWq.js";import"./useField-BLmb3nYo.js";import"./useLabel-C-7vBHBj.js";import"./useLabels-DIVqcXgp.js";import"./useFocusWithin-DIW6wNL4.js";import"./useHighlightSelectionDescription-BhNIVu33.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./useUpdateEffect-5UyKhAbr.js";import"./useLocalizedStringFormatter-CCvumRy5.js";import"./useHasTabbableChild-D7otwkDG.js";import"./getScrollParent-BL0kfGii.js";import"./useLink-B-5lFmx0.js";import"./IconButton.component-DDZkRKxl.js";import"./MaterialIcon.component-I3-mJHvq.js";import"./useRenderProps-iztx6gid.js";import"./index-Biy0CUoC.js";import"./Icons.styles-ic8cRInP.js";import"./BaseButton-yrWz_9zZ.js";import"./mixins-DwVyx3XF.js";import"./index-B3MjBKOG.js";import"./useFocusRing-BGbkkkuE.js";import"./useButton-DJxzHwCK.js";import"./Loading.context-CtSbd-3c.js";import"./SpinnerLoader.component-dTSh5ciI.js";import"./Loader.component-B99t_0s7.js";import"./Flex.component-DnI0BI93.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-CInm2FMM.js";import"./Spinner.component-BrFlUGtV.js";import"./ProgressCircle.component-CTdLpa3O.js";import"./useNumberFormatter-DZILMUMk.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./SkeletonLoader.component-DHinwNLD.js";import"./Label.component-Bp5D33U1.js";import"./Label.context-C-fp9Scu.js";import"./Message.component-Bj26TXOr.js";import"./Message.context-DgfoOAMw.js";import"./ChipGroupField.component-CnKDdN5G.js";import"./displayName-CEXLPPBu.js";import"./Provider-CM1m_3Po.js";import"./useCollectionRenderer-DcwtReUH.js";import"./useListState-CVfC2UCZ.js";import"./ErrorMessage.context-CLPxMDh4.js";import"./ErrorMessage.component-B3JiHyTY.js";const{fn:K}=__STORYBOOK_MODULE_TEST__,Vr={title:"Chips/ChipGroup",component:O,parameters:{layout:"centered",cssprops:{chip:E}},argTypes:{...I,...j,...G,children:{control:!1,description:"`Chip` elements to render"},isReadOnly:{table:{disable:!0}},placeholder:{table:{disable:!0}},name:{table:{disable:!0}},onRemove:{description:"Function to call when a chip is removed",table:{category:"Events"}}}},r={args:{label:"Chip Group",children:[e.jsx(i,{id:"news",children:"News"},"news"),e.jsx(i,{id:"travel",children:"Travel"},"travel"),e.jsx(i,{id:"gaming",children:"Gaming"},"gaming"),e.jsx(i,{id:"shopping",children:"Shopping"},"shopping")]}},o={args:{...r.args,onRemove:K()}},s={args:{...r.args,selectionMode:"multiple",defaultSelectedKeys:["news","shopping"]}},t={args:{...r.args,disabledKeys:["shopping"]}},p={args:{...r.args,labelPlacement:"inline"}},a={args:{...r.args,message:"Pick the topics you're interested in"}},n={args:{...r.args,isInvalid:!0,error:"Pick at least one topic"}},Xr=["Primary","RemoveChip","MultipleSelection","DisabledChips","InlineLabel","WithMessage","WithError"];var m,c,l;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    label: "Chip Group",
    children: [<Chip key="news" id="news">
        News
      </Chip>, <Chip key="travel" id="travel">
        Travel
      </Chip>, <Chip key="gaming" id="gaming">
        Gaming
      </Chip>, <Chip key="shopping" id="shopping">
        Shopping
      </Chip>]
  }
}`,...(l=(c=r.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,g,h;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    onRemove: fn()
  }
}`,...(h=(g=o.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var u,y,C;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    selectionMode: "multiple",
    defaultSelectedKeys: ["news", "shopping"]
  }
}`,...(C=(y=s.parameters)==null?void 0:y.docs)==null?void 0:C.source}}};var b,S,v;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    disabledKeys: ["shopping"]
  }
}`,...(v=(S=t.parameters)==null?void 0:S.docs)==null?void 0:v.source}}};var P,f,w;p.parameters={...p.parameters,docs:{...(P=p.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    labelPlacement: "inline"
  }
}`,...(w=(f=p.parameters)==null?void 0:f.docs)==null?void 0:w.source}}};var x,_,k;a.parameters={...a.parameters,docs:{...(x=a.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    message: "Pick the topics you're interested in"
  }
}`,...(k=(_=a.parameters)==null?void 0:_.docs)==null?void 0:k.source}}};var M,R,T;n.parameters={...n.parameters,docs:{...(M=n.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isInvalid: true,
    error: "Pick at least one topic"
  }
}`,...(T=(R=n.parameters)==null?void 0:R.docs)==null?void 0:T.source}}};export{t as DisabledChips,p as InlineLabel,s as MultipleSelection,r as Primary,o as RemoveChip,n as WithError,a as WithMessage,Xr as __namedExportsOrder,Vr as default};
