import{x as E,j as e}from"./iframe-Bo9xiwL-.js";import{d as G,a as j,I}from"./helpers-C4kCQ-u3.js";import{C as O}from"./ChipGroup.component-DbdpsrQU.js";import{C as i}from"./Chip.component-OicIWmVF.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-C9Ob6ciQ.js";import"./useFocusable-DgXTnOD6.js";import"./useObjectRef-DiUC--kx.js";import"./SSRProvider-eu_FXDRm.js";import"./SkeletonLoader.component-BmH0ZJBy.js";import"./index-B_9Z6Wt9.js";import"./context-Bv5OJANc.js";import"./Loading.context-9rk1PD52.js";import"./Label.component-BGLzCBRp.js";import"./mixins-CHsKzAQl.js";import"./index-CqrU4GCL.js";import"./Label.context-DUudNa37.js";import"./useRenderProps-BnlTWYGw.js";import"./filterDOMProps-CeZl_uWj.js";import"./Message.component-Dh13QLZR.js";import"./Message.context-BKN4OQi9.js";import"./ChipGroupField.component-Dhuu4u6Z.js";import"./displayName-CEXLPPBu.js";import"./Provider-CbXv9H5K.js";import"./useCollectionRenderer-DB529uqn.js";import"./useSelectableItem-Dxy0auvR.js";import"./usePress-DRtqilon.js";import"./useEvent-ClQgNHFx.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-BFQV0GLS.js";import"./useDescription-F5Y6Znk6.js";import"./useListState-f15EpZI9.js";import"./ErrorMessage.context-CzYFuD4E.js";import"./ErrorMessage.component-weib-r9d.js";import"./useSelectableList-BK8NjNZs.js";import"./DOMLayoutDelegate-DtoFeR18.js";import"./useCollator-60cur19X.js";import"./useField-SfFFnUxJ.js";import"./useLabel-CFEzDy-f.js";import"./useLabels-UgNW6Qir.js";import"./useFocusWithin-CjccIMhh.js";import"./useHighlightSelectionDescription-DuYmIeuM.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./useUpdateEffect-BXT0Yph3.js";import"./useLocalizedStringFormatter-BjNPL43o.js";import"./useHasTabbableChild-Cgqa1JVL.js";import"./getScrollParent-BL0kfGii.js";import"./useLink-B405196K.js";import"./IconButton.component-VFNqY6e1.js";import"./BaseButton-DMq3r57k.js";import"./useFocusRing-aqU-DO8j.js";import"./useButton-DXLq_q2O.js";import"./SpinnerLoader.component-DMevpmd9.js";import"./Spinner.component-Cz9Dkhn1.js";import"./ProgressCircle.component-iLrzvzYu.js";import"./useNumberFormatter-Bv5cI3Hx.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Loader.component-CZAx7Zis.js";import"./Flex.component-B_mOAHkw.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C4JLrpVy.js";import"./MaterialIcon.component-CCYJj4ZX.js";import"./Icons.styles-BvoOCAlB.js";const{fn:K}=__STORYBOOK_MODULE_TEST__,Vr={title:"Chips/ChipGroup",component:O,parameters:{layout:"centered",cssprops:{chip:E}},argTypes:{...I,...j,...G,children:{control:!1,description:"`Chip` elements to render"},isReadOnly:{table:{disable:!0}},placeholder:{table:{disable:!0}},name:{table:{disable:!0}},onRemove:{description:"Function to call when a chip is removed",table:{category:"Events"}}}},r={args:{label:"Chip Group",children:[e.jsx(i,{id:"news",children:"News"},"news"),e.jsx(i,{id:"travel",children:"Travel"},"travel"),e.jsx(i,{id:"gaming",children:"Gaming"},"gaming"),e.jsx(i,{id:"shopping",children:"Shopping"},"shopping")]}},o={args:{...r.args,onRemove:K()}},s={args:{...r.args,selectionMode:"multiple",defaultSelectedKeys:["news","shopping"]}},t={args:{...r.args,disabledKeys:["shopping"]}},p={args:{...r.args,labelPlacement:"inline"}},a={args:{...r.args,message:"Pick the topics you're interested in"}},n={args:{...r.args,isInvalid:!0,error:"Pick at least one topic"}},Xr=["Primary","RemoveChip","MultipleSelection","DisabledChips","InlineLabel","WithMessage","WithError"];var m,c,l;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
