import{x as E,j as e}from"./iframe-D0sFwd4Q.js";import{d as G,a as j,I}from"./helpers-DzPrqJf5.js";import{C as i}from"./Chip.component-CMvwF2GK.js";import{C as O}from"./ChipGroup.component-BuyCTyXf.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-D5sVd7gR.js";import"./useFocusable-ACmZm6Qh.js";import"./useObjectRef-B8wPKGbw.js";import"./SSRProvider-BapxASXZ.js";import"./filterDOMProps-CeZl_uWj.js";import"./useSelectableList-C7ZagkR7.js";import"./useSelectableItem-DjI2ipQ9.js";import"./usePress-B1nXpcjU.js";import"./useEvent-DAt_CJk_.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-BkLRj1jk.js";import"./context-AWuOsNBq.js";import"./useDescription-BxL-7RTX.js";import"./DOMLayoutDelegate-DQo0JKcJ.js";import"./useCollator-KTSnThex.js";import"./useField-B5HMPDi_.js";import"./useLabel-BP6BYAUm.js";import"./useLabels-DkTDneLt.js";import"./useFocusWithin-bE1tGCOZ.js";import"./useHighlightSelectionDescription-CbsDxo5V.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./useUpdateEffect-CrWWxJZO.js";import"./useLocalizedStringFormatter-DZIVTt4G.js";import"./useHasTabbableChild-BuRCfY1r.js";import"./getScrollParent-BL0kfGii.js";import"./useLink-DAmEzTMr.js";import"./IconButton.component-CaM8X-rQ.js";import"./BaseButton--MaDCgqN.js";import"./mixins-DOXUOub5.js";import"./index-CVbAdm-P.js";import"./useRenderProps-BpXcgCx_.js";import"./index-DbsiEl6S.js";import"./useFocusRing-D4iHP4dN.js";import"./useButton-DAo7xOF7.js";import"./Loading.context-CB0ZnGBr.js";import"./SpinnerLoader.component-CO_9HbZN.js";import"./Loader.component-BgWK-fUp.js";import"./Flex.component-qkjff6QG.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C6ui6b9c.js";import"./Spinner.component-DNru7fmM.js";import"./ProgressCircle.component-Cegrz8g-.js";import"./useNumberFormatter-DNDP1Tds.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./MaterialIcon.component-D5LmHG_A.js";import"./Icons.styles-DO8YejdD.js";import"./SkeletonLoader.component-0VMIsDgx.js";import"./Label.component-D27nUpTN.js";import"./Label.context-CnfxrhC7.js";import"./Message.component-DHu9VfZ5.js";import"./Message.context-Cdkonz1G.js";import"./ChipGroupField.component-CfFpi_-T.js";import"./displayName-CEXLPPBu.js";import"./Provider-PDbhjlwx.js";import"./useCollectionRenderer-D5hPPVMj.js";import"./useListState-EixK-FhY.js";import"./ErrorMessage.context-BgKAmOe7.js";import"./ErrorMessage.component-Du_z71DU.js";const{fn:K}=__STORYBOOK_MODULE_TEST__,Vr={title:"Chips/ChipGroup",component:O,parameters:{layout:"centered",cssprops:{chip:E}},argTypes:{...I,...j,...G,children:{control:!1,description:"`Chip` elements to render"},isReadOnly:{table:{disable:!0}},placeholder:{table:{disable:!0}},name:{table:{disable:!0}},onRemove:{description:"Function to call when a chip is removed",table:{category:"Events"}}}},r={args:{label:"Chip Group",children:[e.jsx(i,{id:"news",children:"News"},"news"),e.jsx(i,{id:"travel",children:"Travel"},"travel"),e.jsx(i,{id:"gaming",children:"Gaming"},"gaming"),e.jsx(i,{id:"shopping",children:"Shopping"},"shopping")]}},o={args:{...r.args,onRemove:K()}},s={args:{...r.args,selectionMode:"multiple",defaultSelectedKeys:["news","shopping"]}},t={args:{...r.args,disabledKeys:["shopping"]}},p={args:{...r.args,labelPlacement:"inline"}},a={args:{...r.args,message:"Pick the topics you're interested in"}},n={args:{...r.args,isInvalid:!0,error:"Pick at least one topic"}},Xr=["Primary","RemoveChip","MultipleSelection","DisabledChips","InlineLabel","WithMessage","WithError"];var m,c,l;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
