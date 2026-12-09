import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{A as t,S as n,n as r,r as i}from"./iframe-okUocIUP.js";import{n as a,t as o}from"./ProgressCircle.component-DYXD4Qo9.js";import{C as s,t as c,y as l}from"./helpers-BK-3Suyw.js";var u,d,f,p,m,h,g;function _(){return(_=e((()=>{r(),a(),s(),n(),u=i.meta({title:`Feedback/Loading/ProgressCircle`,component:o,parameters:{layout:`centered`,cssprops:{progressCircle:t}},argTypes:{...c,...l,value:{control:`number`,description:`The value of the progress circle. Must be between maxValue and minValue.`,table:{defaultValue:{summary:`0`}}},maxValue:{control:`number`,description:`The maximum value of the progress circle.`,table:{defaultValue:{summary:`100`}}},minValue:{control:`number`,description:`The minimum value of the progress circle.`,table:{defaultValue:{summary:`0`}}},isIndeterminate:{control:`boolean`,description:`Whether the progress circle is indeterminate.`},$trackColor:{control:`color`},$indicatorColor:{control:`color`},$bg:{control:`color`},showValueLabel:{control:`boolean`,description:`Whether to show the value label.`},valueLabel:{control:`text`,description:`Custom value label to display in the center of the circle.`},formatOptions:{control:`object`,description:`Options to format the value label.`}}}),d=u.story({args:{"aria-label":`Upload progress`,value:35,$size:`100`}}),f=u.story({args:{...d.input.args,$trackWidth:`5`,showValueLabel:!0}}),p=u.story({args:{...d.input.args,$trackWidth:`5`,showValueLabel:!0,formatOptions:{style:`currency`,currency:`JPY`}}}),m=u.story({args:{"aria-label":`Loading`,isIndeterminate:!0,$trackColor:`transparent`,$linecap:`round`,$size:`100`,$trackWidth:`5`}}),h=u.story({args:{"aria-label":`Progress`,value:50,minValue:20,maxValue:80,$trackWidth:`5`,$size:`100`,showValueLabel:!0}}),g=[`Primary`,`ValueLabel`,`ValueLabelFormatOptions`,`Indeterminate`,`CustomRange`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    "aria-label": "Upload progress",
    value: 35,
    $size: "100",
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    $trackWidth: "5",
    showValueLabel: true,
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    $trackWidth: "5",
    showValueLabel: true,
    formatOptions: {
      style: "currency",
      currency: "JPY",
    },
  },
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    "aria-label": "Loading",
    isIndeterminate: true,
    $trackColor: "transparent",
    $linecap: "round",
    $size: "100",
    $trackWidth: "5",
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    "aria-label": "Progress",
    value: 50,
    minValue: 20,
    maxValue: 80,
    $trackWidth: "5",
    $size: "100",
    showValueLabel: true,
  },
})`,...h.input.parameters?.docs?.source}}}})))()}_();export{h as CustomRange,m as Indeterminate,d as Primary,f as ValueLabel,p as ValueLabelFormatOptions,g as __namedExportsOrder};