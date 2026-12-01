import{d as y}from"./helpers-Bkjsamof.js";import{h as L}from"./iframe-ec9B4GQv.js";import{T as P}from"./ToggleSwitch.component-8eqnhDKI.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-DBNPPRSX.js";import"./useFocusable-kqOf9hCg.js";import"./useObjectRef-BWKPmz46.js";import"./SSRProvider-DOF0XmQ2.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CBjKvOJ2.js";import"./useToggle-DLP_UAcF.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFormReset-D3xQQA4i.js";import"./usePress-CYHIjFyA.js";import"./VisuallyHidden-BP0Tj2h0.js";import"./useFocusWithin-Clk-oMPR.js";import"./mixins-hFhjTf_P.js";import"./SkeletonLoader.component-Bp3oBFxf.js";import"./context-DbTLF7vv.js";import"./useForwardedRef-PBrrOCZg.js";import"./util-BHW5dmH4.js";import"./useFocusRing-CNWKjXiJ.js";import"./useRenderProps-Bc8VOaF3.js";import"./Loading.context-DmqOMZp-.js";const U={title:"Inputs/Choose State/ToggleSwitch",component:P,parameters:{layout:"centered",cssprops:{toggle:L}},argTypes:{...y,children:{control:"text",description:"Label rendered next to the switch"},onChange:{control:!1,description:"Called with the new selected state when the switch is toggled",table:{category:"Events"}},defaultSelected:{control:"boolean",description:"Whether the switch is checked by default for an uncontrolled component"},isSelected:{control:"boolean",description:"Whether the switch is checked for a controlled component"}}},r={args:{children:"Toggle switch"}},e={args:{...r.args,defaultSelected:!0}},t={args:{...r.args,isDisabled:!0}},o={args:{...r.args,childrenPosition:"right"}},a={args:{...r.args,isLoading:!0,loadingLabel:"Loading"}},V=["Primary","Selected","Disabled","ChildrenOnRight","Loading"];var s,i,n;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
