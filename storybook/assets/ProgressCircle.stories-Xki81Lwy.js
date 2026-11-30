import{f,A as L}from"./helpers-bINrIqMt.js";import{y as P}from"./iframe-BmxXzLjA.js";import{P as k}from"./ProgressCircle.component-BkgeZs3a.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-CtVnpjB8.js";import"./useFocusable-Dk29lQ-w.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./preload-helper-Dp1pzeXC.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLabel-BmyKd_4x.js";import"./useLabels-DHXi0b3v.js";import"./useNumberFormatter-C9pk7dwF.js";import"./context-BYfezJFk.js";import"./NumberFormatter-DNR9MAW-.js";import"./index-DdSpldO2.js";import"./useRenderProps-DfXVZoG_.js";import"./index-SUrrfnhQ.js";import"./colors-PU9nFmCW.js";const q={title:"Feedback/ProgressCircle",component:k,parameters:{layout:"centered",cssprops:{progressCircle:P}},argTypes:{...L,...f,value:{control:"number",description:"The value of the progress circle. Must be between maxValue and minValue.",table:{defaultValue:{summary:"0"}}},maxValue:{control:"number",description:"The maximum value of the progress circle.",table:{defaultValue:{summary:"100"}}},minValue:{control:"number",description:"The minimum value of the progress circle.",table:{defaultValue:{summary:"0"}}},isIndeterminate:{control:"boolean",description:"Whether the progress circle is indeterminate."},$trackColor:{control:"color"},$indicatorColor:{control:"color"},$bg:{control:"color"},showValueLabel:{control:"boolean",description:"Whether to show the value label."},valueLabel:{control:"text",description:"Custom value label to display in the center of the circle."},formatOptions:{control:"object",description:"Options to format the value label."}}},r={args:{"aria-label":"Upload progress",value:35,$size:"100"}},e={args:{...r.args,$trackWidth:"5",showValueLabel:!0}},a={args:{...r.args,$trackWidth:"5",showValueLabel:!0,formatOptions:{style:"currency",currency:"JPY"}}},o={args:{"aria-label":"Loading",isIndeterminate:!0,$trackColor:"transparent",$linecap:"round",$size:"100",$trackWidth:"5"}},t={args:{"aria-label":"Progress",value:50,minValue:20,maxValue:80,$trackWidth:"5",$size:"100",showValueLabel:!0}},B=["Primary","ValueLabel","ValueLabelFormatOptions","Indeterminate","CustomRange"];var s,n,l;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    "aria-label": "Upload progress",
    value: 35,
    $size: "100"
  }
}`,...(l=(n=r.parameters)==null?void 0:n.docs)==null?void 0:l.source}}};var i,c,m;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    $trackWidth: "5",
    showValueLabel: true
  }
}`,...(m=(c=e.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var u,p,d;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    $trackWidth: "5",
    showValueLabel: true,
    formatOptions: {
      style: "currency",
      currency: "JPY"
    }
  }
}`,...(d=(p=a.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};var g,b,h;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    "aria-label": "Loading",
    isIndeterminate: true,
    $trackColor: "transparent",
    $linecap: "round",
    $size: "100",
    $trackWidth: "5"
  }
}`,...(h=(b=o.parameters)==null?void 0:b.docs)==null?void 0:h.source}}};var V,$,y;t.parameters={...t.parameters,docs:{...(V=t.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    "aria-label": "Progress",
    value: 50,
    minValue: 20,
    maxValue: 80,
    $trackWidth: "5",
    $size: "100",
    showValueLabel: true
  }
}`,...(y=($=t.parameters)==null?void 0:$.docs)==null?void 0:y.source}}};export{t as CustomRange,o as Indeterminate,r as Primary,e as ValueLabel,a as ValueLabelFormatOptions,B as __namedExportsOrder,q as default};
