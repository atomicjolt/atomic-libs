import{d as y}from"./helpers-DY66x9ht.js";import{h as L}from"./iframe-DgEIgRJL.js";import{T as P}from"./ToggleSwitch.component-CU9yafkm.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-XTs81Cnz.js";import"./useFocusable-BuTTYO6D.js";import"./useObjectRef-Cymapdz8.js";import"./SSRProvider-DD5VVKJU.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Biy0CUoC.js";import"./useToggle-Dwpu1V9L.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFormReset-DX5yk4RW.js";import"./usePress-BwDkhkxs.js";import"./VisuallyHidden-CO8s4oM6.js";import"./useFocusWithin-DIW6wNL4.js";import"./mixins-DwVyx3XF.js";import"./SkeletonLoader.component-DHinwNLD.js";import"./context-EXcZGYq1.js";import"./useForwardedRef-DGEZx_LS.js";import"./util-D0yzfvtK.js";import"./useFocusRing-BGbkkkuE.js";import"./useRenderProps-iztx6gid.js";import"./Loading.context-CtSbd-3c.js";const U={title:"Inputs/Choose State/ToggleSwitch",component:P,parameters:{layout:"centered",cssprops:{toggle:L}},argTypes:{...y,children:{control:"text",description:"Label rendered next to the switch"},onChange:{control:!1,description:"Called with the new selected state when the switch is toggled",table:{category:"Events"}},defaultSelected:{control:"boolean",description:"Whether the switch is checked by default for an uncontrolled component"},isSelected:{control:"boolean",description:"Whether the switch is checked for a controlled component"}}},r={args:{children:"Toggle switch"}},e={args:{...r.args,defaultSelected:!0}},t={args:{...r.args,isDisabled:!0}},o={args:{...r.args,childrenPosition:"right"}},a={args:{...r.args,isLoading:!0,loadingLabel:"Loading"}},V=["Primary","Selected","Disabled","ChildrenOnRight","Loading"];var s,i,n;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    children: "Toggle switch"
  }
}`,...(n=(i=r.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};var c,d,m;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultSelected: true
  }
}`,...(m=(d=e.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var p,l,g;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isDisabled: true
  }
}`,...(g=(l=t.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};var h,u,S;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    childrenPosition: "right"
  }
}`,...(S=(u=o.parameters)==null?void 0:u.docs)==null?void 0:S.source}}};var b,f,w;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isLoading: true,
    loadingLabel: "Loading"
  }
}`,...(w=(f=a.parameters)==null?void 0:f.docs)==null?void 0:w.source}}};export{o as ChildrenOnRight,t as Disabled,a as Loading,r as Primary,e as Selected,V as __namedExportsOrder,U as default};
