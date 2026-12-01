import{C as E}from"./Chip.component-CMvwF2GK.js";import{P as A}from"./helpers-DzPrqJf5.js";import"./iframe-D0sFwd4Q.js";import"./preload-helper-Dp1pzeXC.js";import"./useObjectRef-B8wPKGbw.js";import"./SSRProvider-BapxASXZ.js";import"./filterDOMProps-CeZl_uWj.js";import"./useSelectableList-C7ZagkR7.js";import"./useSelectableItem-DjI2ipQ9.js";import"./useFocusable-ACmZm6Qh.js";import"./usePress-B1nXpcjU.js";import"./useEvent-DAt_CJk_.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-BkLRj1jk.js";import"./context-AWuOsNBq.js";import"./useDescription-BxL-7RTX.js";import"./DOMLayoutDelegate-DQo0JKcJ.js";import"./useCollator-KTSnThex.js";import"./useField-B5HMPDi_.js";import"./useLabel-BP6BYAUm.js";import"./useLabels-DkTDneLt.js";import"./useFocusWithin-bE1tGCOZ.js";import"./useHighlightSelectionDescription-CbsDxo5V.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./useUpdateEffect-CrWWxJZO.js";import"./useLocalizedStringFormatter-DZIVTt4G.js";import"./useHasTabbableChild-BuRCfY1r.js";import"./getScrollParent-BL0kfGii.js";import"./Collection-D5sVd7gR.js";import"./useLink-DAmEzTMr.js";import"./IconButton.component-CaM8X-rQ.js";import"./BaseButton--MaDCgqN.js";import"./mixins-DOXUOub5.js";import"./index-CVbAdm-P.js";import"./useRenderProps-BpXcgCx_.js";import"./index-DbsiEl6S.js";import"./useFocusRing-D4iHP4dN.js";import"./useButton-DAo7xOF7.js";import"./Loading.context-CB0ZnGBr.js";import"./SpinnerLoader.component-CO_9HbZN.js";import"./Loader.component-BgWK-fUp.js";import"./Flex.component-qkjff6QG.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C6ui6b9c.js";import"./Spinner.component-DNru7fmM.js";import"./ProgressCircle.component-Cegrz8g-.js";import"./useNumberFormatter-DNDP1Tds.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./MaterialIcon.component-D5LmHG_A.js";import"./Icons.styles-DO8YejdD.js";import"./scale-CqCDTNu0.js";const{fn:w}=__STORYBOOK_MODULE_TEST__,Wr={title:"Chips/Chip",component:E,parameters:{layout:"centered"},argTypes:{children:{type:"string"},variant:{control:"select",options:["default","warning","success","danger"]},onRemove:{description:"Function to call when the chip is removed",table:{category:"Events"}},onAction:{table:{disable:!0}}}},r={args:{children:"Chip"}},e={args:{...r.args,onRemove:w()}},s={args:{...r.args,variant:"warning"}},a={args:{...r.args,variant:"success"}},o={args:{...r.args,variant:"danger"}},t={args:{...e.args,isDisabled:!0}},i={args:{...r.args,onPress:w()},argTypes:{...A}},Br=["Primary","Removable","Warning","Success","Danger","Disabled","Pressable"];var m,p,n;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    children: "Chip"
  }
}`,...(n=(p=r.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};var c,g,d;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    onRemove: fn()
  }
}`,...(d=(g=e.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};var u,l,v;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "warning"
  }
}`,...(v=(l=s.parameters)==null?void 0:l.docs)==null?void 0:v.source}}};var y,b,P;a.parameters={...a.parameters,docs:{...(y=a.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "success"
  }
}`,...(P=(b=a.parameters)==null?void 0:b.docs)==null?void 0:P.source}}};var h,S,_;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "danger"
  }
}`,...(_=(S=o.parameters)==null?void 0:S.docs)==null?void 0:_.source}}};var T,f,C;t.parameters={...t.parameters,docs:{...(T=t.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    ...Removable.args,
    isDisabled: true
  }
}`,...(C=(f=t.parameters)==null?void 0:f.docs)==null?void 0:C.source}}};var D,R,O;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    onPress: fn()
  },
  argTypes: {
    ...PressableArgTypes
  }
}`,...(O=(R=i.parameters)==null?void 0:R.docs)==null?void 0:O.source}}};export{o as Danger,t as Disabled,i as Pressable,r as Primary,e as Removable,a as Success,s as Warning,Br as __namedExportsOrder,Wr as default};
