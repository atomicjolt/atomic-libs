import{x as E,j as e}from"./iframe-BmxXzLjA.js";import{d as G,a as j,I}from"./helpers-bINrIqMt.js";import{C as i}from"./Chip.component-BvyB3Mj2.js";import{C as O}from"./ChipGroup.component-BByPAjyY.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-CtVnpjB8.js";import"./useFocusable-Dk29lQ-w.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./filterDOMProps-CeZl_uWj.js";import"./useSelectableList-DT03cQPs.js";import"./useSelectableItem-y_q_jzwQ.js";import"./usePress-C4OWLSpL.js";import"./useEvent-B5l1rQIz.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-DUK3F2RS.js";import"./context-BYfezJFk.js";import"./useDescription-BJ1LTGd3.js";import"./DOMLayoutDelegate-CDl6t064.js";import"./useCollator-DgK3aUb6.js";import"./useField-DR_Z6emy.js";import"./useLabel-BmyKd_4x.js";import"./useLabels-DHXi0b3v.js";import"./useFocusWithin-RYnZiRt7.js";import"./useHighlightSelectionDescription-Cw6cApFu.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./useUpdateEffect-B3S_YbWc.js";import"./useLocalizedStringFormatter-BVVXrs4I.js";import"./useHasTabbableChild-2sfdMtew.js";import"./getScrollParent-BL0kfGii.js";import"./useLink-hfX5F6AU.js";import"./IconButton.component-NC7ePSfZ.js";import"./BaseButton-c5DGRfG4.js";import"./mixins-Barr6aQo.js";import"./index-DdSpldO2.js";import"./useRenderProps-DfXVZoG_.js";import"./index-SUrrfnhQ.js";import"./useFocusRing-Dxz801rF.js";import"./useButton-B9gm0zNa.js";import"./Loading.context-XOQ_jTL5.js";import"./SpinnerLoader.component-C3q-Ypbk.js";import"./Loader.component-CCwa-TX9.js";import"./Flex.component-BNRMpBVI.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BD7JNrhN.js";import"./Spinner.component-D91oQfaZ.js";import"./ProgressCircle.component-BkgeZs3a.js";import"./useNumberFormatter-C9pk7dwF.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./MaterialIcon.component-Dh0g0baU.js";import"./Icons.styles-5QjWkmnH.js";import"./SkeletonLoader.component-Bvx70x6W.js";import"./Label.component-Dzhie5dO.js";import"./Label.context-CYg4k1GA.js";import"./Message.component-C2UYzW3H.js";import"./Message.context-CrPUzt6h.js";import"./ChipGroupField.component-C390KJl5.js";import"./displayName-CEXLPPBu.js";import"./Provider-Uyn0DCoq.js";import"./useCollectionRenderer-DdfzzFCy.js";import"./useListState-Cn522Lg4.js";import"./ErrorMessage.context-CtBO6fZA.js";import"./ErrorMessage.component-BdX3QZl9.js";const{fn:K}=__STORYBOOK_MODULE_TEST__,Vr={title:"Chips/ChipGroup",component:O,parameters:{layout:"centered",cssprops:{chip:E}},argTypes:{...I,...j,...G,children:{control:!1,description:"`Chip` elements to render"},isReadOnly:{table:{disable:!0}},placeholder:{table:{disable:!0}},name:{table:{disable:!0}},onRemove:{description:"Function to call when a chip is removed",table:{category:"Events"}}}},r={args:{label:"Chip Group",children:[e.jsx(i,{id:"news",children:"News"},"news"),e.jsx(i,{id:"travel",children:"Travel"},"travel"),e.jsx(i,{id:"gaming",children:"Gaming"},"gaming"),e.jsx(i,{id:"shopping",children:"Shopping"},"shopping")]}},o={args:{...r.args,onRemove:K()}},s={args:{...r.args,selectionMode:"multiple",defaultSelectedKeys:["news","shopping"]}},t={args:{...r.args,disabledKeys:["shopping"]}},p={args:{...r.args,labelPlacement:"inline"}},a={args:{...r.args,message:"Pick the topics you're interested in"}},n={args:{...r.args,isInvalid:!0,error:"Pick at least one topic"}},Xr=["Primary","RemoveChip","MultipleSelection","DisabledChips","InlineLabel","WithMessage","WithError"];var m,c,l;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
