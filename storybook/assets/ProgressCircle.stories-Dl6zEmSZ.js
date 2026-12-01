import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{b as t,f as n}from"./iframe-CBLuKBTp.js";import{n as r,t as i}from"./ProgressCircle.component-DcHpQ9Q5.js";import{b as a,t as o,w as s}from"./helpers-BR_MiSuH.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{r(),s(),n(),c={title:`Feedback/Loading/ProgressCircle`,component:i,parameters:{layout:`centered`,cssprops:{progressCircle:t}},argTypes:{...o,...a,value:{control:`number`,description:`The value of the progress circle. Must be between maxValue and minValue.`,table:{defaultValue:{summary:`0`}}},maxValue:{control:`number`,description:`The maximum value of the progress circle.`,table:{defaultValue:{summary:`100`}}},minValue:{control:`number`,description:`The minimum value of the progress circle.`,table:{defaultValue:{summary:`0`}}},isIndeterminate:{control:`boolean`,description:`Whether the progress circle is indeterminate.`},$trackColor:{control:`color`},$indicatorColor:{control:`color`},$bg:{control:`color`},showValueLabel:{control:`boolean`,description:`Whether to show the value label.`},valueLabel:{control:`text`,description:`Custom value label to display in the center of the circle.`},formatOptions:{control:`object`,description:`Options to format the value label.`}}},l={args:{"aria-label":`Upload progress`,value:35,$size:`100`}},u={args:{...l.args,$trackWidth:`5`,showValueLabel:!0}},d={args:{...l.args,$trackWidth:`5`,showValueLabel:!0,formatOptions:{style:`currency`,currency:`JPY`}}},f={args:{"aria-label":`Loading`,isIndeterminate:!0,$trackColor:`transparent`,$linecap:`round`,$size:`100`,$trackWidth:`5`}},p={args:{"aria-label":`Progress`,value:50,minValue:20,maxValue:80,$trackWidth:`5`,$size:`100`,showValueLabel:!0}},m=[`Primary`,`ValueLabel`,`ValueLabelFormatOptions`,`Indeterminate`,`CustomRange`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    "aria-label": "Upload progress",
    value: 35,
    $size: "100"
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    $trackWidth: "5",
    showValueLabel: true
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    $trackWidth: "5",
    showValueLabel: true,
    formatOptions: {
      style: "currency",
      currency: "JPY"
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    "aria-label": "Loading",
    isIndeterminate: true,
    $trackColor: "transparent",
    $linecap: "round",
    $size: "100",
    $trackWidth: "5"
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    "aria-label": "Progress",
    value: 50,
    minValue: 20,
    maxValue: 80,
    $trackWidth: "5",
    $size: "100",
    showValueLabel: true
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as CustomRange,f as Indeterminate,l as Primary,u as ValueLabel,d as ValueLabelFormatOptions,m as __namedExportsOrder,c as default};