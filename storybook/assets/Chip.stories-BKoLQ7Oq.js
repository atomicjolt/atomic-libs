import{C as E}from"./Chip.component-BvyB3Mj2.js";import{P as A}from"./helpers-bINrIqMt.js";import"./iframe-BmxXzLjA.js";import"./preload-helper-Dp1pzeXC.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./filterDOMProps-CeZl_uWj.js";import"./useSelectableList-DT03cQPs.js";import"./useSelectableItem-y_q_jzwQ.js";import"./useFocusable-Dk29lQ-w.js";import"./usePress-C4OWLSpL.js";import"./useEvent-B5l1rQIz.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-DUK3F2RS.js";import"./context-BYfezJFk.js";import"./useDescription-BJ1LTGd3.js";import"./DOMLayoutDelegate-CDl6t064.js";import"./useCollator-DgK3aUb6.js";import"./useField-DR_Z6emy.js";import"./useLabel-BmyKd_4x.js";import"./useLabels-DHXi0b3v.js";import"./useFocusWithin-RYnZiRt7.js";import"./useHighlightSelectionDescription-Cw6cApFu.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./useUpdateEffect-B3S_YbWc.js";import"./useLocalizedStringFormatter-BVVXrs4I.js";import"./useHasTabbableChild-2sfdMtew.js";import"./getScrollParent-BL0kfGii.js";import"./Collection-CtVnpjB8.js";import"./useLink-hfX5F6AU.js";import"./IconButton.component-NC7ePSfZ.js";import"./BaseButton-c5DGRfG4.js";import"./mixins-Barr6aQo.js";import"./index-DdSpldO2.js";import"./useRenderProps-DfXVZoG_.js";import"./index-SUrrfnhQ.js";import"./useFocusRing-Dxz801rF.js";import"./useButton-B9gm0zNa.js";import"./Loading.context-XOQ_jTL5.js";import"./SpinnerLoader.component-C3q-Ypbk.js";import"./Loader.component-CCwa-TX9.js";import"./Flex.component-BNRMpBVI.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BD7JNrhN.js";import"./Spinner.component-D91oQfaZ.js";import"./ProgressCircle.component-BkgeZs3a.js";import"./useNumberFormatter-C9pk7dwF.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./MaterialIcon.component-Dh0g0baU.js";import"./Icons.styles-5QjWkmnH.js";import"./scale-CqCDTNu0.js";const{fn:w}=__STORYBOOK_MODULE_TEST__,Wr={title:"Chips/Chip",component:E,parameters:{layout:"centered"},argTypes:{children:{type:"string"},variant:{control:"select",options:["default","warning","success","danger"]},onRemove:{description:"Function to call when the chip is removed",table:{category:"Events"}},onAction:{table:{disable:!0}}}},r={args:{children:"Chip"}},e={args:{...r.args,onRemove:w()}},s={args:{...r.args,variant:"warning"}},a={args:{...r.args,variant:"success"}},o={args:{...r.args,variant:"danger"}},t={args:{...e.args,isDisabled:!0}},i={args:{...r.args,onPress:w()},argTypes:{...A}},Br=["Primary","Removable","Warning","Success","Danger","Disabled","Pressable"];var m,p,n;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
