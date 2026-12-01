import{x as E,j as e}from"./iframe-H3WVD6uk.js";import{d as G,a as j,I}from"./helpers-BnupucT2.js";import{C as O}from"./ChipGroup.component-BAI1HXoJ.js";import{C as i}from"./Chip.component-B0DBkD66.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-LmDBjkX8.js";import"./useFocusable-vH-qHYxm.js";import"./useObjectRef-C_VEXxQR.js";import"./SSRProvider-DZakr_Zq.js";import"./SkeletonLoader.component-sx5vvs6Q.js";import"./index-DrtVBOQt.js";import"./context-BymdHnw9.js";import"./Loading.context-DKyRGiaj.js";import"./Label.component-BcKyEU-E.js";import"./mixins-RfobH_1r.js";import"./index-Dap4XM0T.js";import"./Label.context-CoTatNwu.js";import"./useRenderProps-J9pgnvEn.js";import"./filterDOMProps-CeZl_uWj.js";import"./Message.component-qNjEZmW9.js";import"./Message.context-AOIxCdNf.js";import"./ChipGroupField.component-Dzg2cCir.js";import"./displayName-CEXLPPBu.js";import"./fieldWrapperDOMProps-pNCNQgZe.js";import"./Provider-B7XdVQ13.js";import"./useCollectionRenderer-BI8uSAME.js";import"./useSelectableItem-xzSBCWOS.js";import"./usePress-Gn_2lxD0.js";import"./useEvent-Dsy3yV_r.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-L8L6V_iq.js";import"./useDescription-azygO1fL.js";import"./useListState-BMmxnQt_.js";import"./ErrorMessage.context-C6F-o_1M.js";import"./ErrorMessage.component-CownkKjY.js";import"./useSelectableList-j0yQFDKm.js";import"./DOMLayoutDelegate-D3ZSHuCx.js";import"./useCollator-CP3bTVVi.js";import"./useField-Yd8-hpIh.js";import"./useLabel-B6TEX3Sp.js";import"./useLabels-B68y2Hj4.js";import"./useFocusWithin-Cvc683vt.js";import"./useHighlightSelectionDescription-DzRfqb7s.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./useUpdateEffect-CXvc19GQ.js";import"./useLocalizedStringFormatter-B0UkXcY0.js";import"./useHasTabbableChild-DACDJdmh.js";import"./getScrollParent-BL0kfGii.js";import"./useLink-BV-bbI6Z.js";import"./IconButton.component-2GZSRuYC.js";import"./MaterialIcon.component-Da9oeCz-.js";import"./Icons.styles-D3IN7Y91.js";import"./BaseButton-EUXC5BjT.js";import"./useFocusRing-BgNVHkNx.js";import"./useButton-BpPo_shQ.js";import"./SpinnerLoader.component-BbmRvW88.js";import"./Spinner.component-CJMb-skB.js";import"./ProgressCircle.component-C9P0AMBa.js";import"./useNumberFormatter-XNnQxqDM.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Loader.component-BWDQYNrM.js";import"./Flex.component-DlCLhnK-.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BNmLSqDt.js";const{fn:K}=__STORYBOOK_MODULE_TEST__,Xr={title:"Chips/ChipGroup",component:O,parameters:{layout:"centered",cssprops:{chip:E}},argTypes:{...I,...j,...G,children:{control:!1,description:"`Chip` elements to render"},isReadOnly:{table:{disable:!0}},placeholder:{table:{disable:!0}},name:{table:{disable:!0}},onRemove:{description:"Function to call when a chip is removed",table:{category:"Events"}}}},r={args:{label:"Chip Group",children:[e.jsx(i,{id:"news",children:"News"},"news"),e.jsx(i,{id:"travel",children:"Travel"},"travel"),e.jsx(i,{id:"gaming",children:"Gaming"},"gaming"),e.jsx(i,{id:"shopping",children:"Shopping"},"shopping")]}},o={args:{...r.args,onRemove:K()}},s={args:{...r.args,selectionMode:"multiple",defaultSelectedKeys:["news","shopping"]}},t={args:{...r.args,disabledKeys:["shopping"]}},p={args:{...r.args,labelPlacement:"inline"}},a={args:{...r.args,message:"Pick the topics you're interested in"}},n={args:{...r.args,isInvalid:!0,error:"Pick at least one topic"}},Zr=["Primary","RemoveChip","MultipleSelection","DisabledChips","InlineLabel","WithMessage","WithError"];var m,c,l;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(T=(R=n.parameters)==null?void 0:R.docs)==null?void 0:T.source}}};export{t as DisabledChips,p as InlineLabel,s as MultipleSelection,r as Primary,o as RemoveChip,n as WithError,a as WithMessage,Zr as __namedExportsOrder,Xr as default};
