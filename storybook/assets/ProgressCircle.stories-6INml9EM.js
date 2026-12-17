import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{A as t,S as n,n as r,r as i}from"./iframe-DXHPnTil.js";import{n as a,t as o}from"./ProgressCircle.component-BVIaV8dy.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{r(),a(),n(),s=i.meta({title:`Feedback/Loading/ProgressCircle`,component:o,parameters:{layout:`centered`,cssprops:{progressCircle:t}},argTypes:{value:{control:`number`,description:`The value of the progress circle. Must be between maxValue and minValue.`,table:{defaultValue:{summary:`0`}}},maxValue:{control:`number`,description:`The maximum value of the progress circle.`,table:{defaultValue:{summary:`100`}}},minValue:{control:`number`,description:`The minimum value of the progress circle.`,table:{defaultValue:{summary:`0`}}},isIndeterminate:{control:`boolean`,description:`Whether the progress circle is indeterminate.`},$trackColor:{control:`color`},$indicatorColor:{control:`color`},$bg:{control:`color`},showValueLabel:{control:`boolean`,description:`Whether to show the value label.`},valueLabel:{control:`text`,description:`Custom value label to display in the center of the circle.`},formatOptions:{control:`object`,description:`Options to format the value label.`}}}),c=s.story({args:{"aria-label":`Upload progress`,value:35,$size:`100`}}),l=s.story({args:{...c.input.args,$trackWidth:`5`,showValueLabel:!0}}),u=s.story({args:{...c.input.args,$trackWidth:`5`,showValueLabel:!0,formatOptions:{style:`currency`,currency:`JPY`}}}),d=s.story({args:{"aria-label":`Loading`,isIndeterminate:!0,$trackColor:`transparent`,$linecap:`round`,$size:`100`,$trackWidth:`5`}}),f=s.story({args:{"aria-label":`Progress`,value:50,minValue:20,maxValue:80,$trackWidth:`5`,$size:`100`,showValueLabel:!0}}),p=[`Primary`,`ValueLabel`,`ValueLabelFormatOptions`,`Indeterminate`,`CustomRange`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    "aria-label": "Upload progress",
    value: 35,
    $size: "100",
  },
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    $trackWidth: "5",
    showValueLabel: true,
  },
})`,...l.input.parameters?.docs?.source}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    $trackWidth: "5",
    showValueLabel: true,
    formatOptions: {
      style: "currency",
      currency: "JPY",
    },
  },
})`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    "aria-label": "Loading",
    isIndeterminate: true,
    $trackColor: "transparent",
    $linecap: "round",
    $size: "100",
    $trackWidth: "5",
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    "aria-label": "Progress",
    value: 50,
    minValue: 20,
    maxValue: 80,
    $trackWidth: "5",
    $size: "100",
    showValueLabel: true,
  },
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{f as CustomRange,d as Indeterminate,c as Primary,l as ValueLabel,u as ValueLabelFormatOptions,p as __namedExportsOrder};