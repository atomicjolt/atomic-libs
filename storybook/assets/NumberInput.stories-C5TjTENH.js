import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,C as n,S as r,n as i,r as a,zt as o}from"./iframe-DUNBFU4O.js";import{n as s,t as c}from"./NumberInput.component-Bd3DBj4s.js";var l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{o(),i(),s(),r(),t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u=a.meta({title:`Inputs/Text/NumberInput`,component:c,parameters:{layout:`centered`,cssprops:{input:n}},argTypes:{variant:{options:[`default`,`floating`],description:`Variant of the input`,table:{defaultValue:{summary:`"default"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},formatOptions:{control:`object`,description:`Options for formatting the number`},minValue:{control:`number`,description:`Minimum value allowed`},maxValue:{control:`number`,description:`Maximum value allowed`},defaultValue:{control:`number`,description:`Initial value of the input when uncontrolled`},step:{control:`number`,description:`Amount the value changes by when using the increment and decrement buttons or arrow keys`},onChange:{description:`Called with the new number when the value changes`,table:{category:`Events`}}}}),d=u.story({args:{onChange:l(),label:`Number input`}}),f=u.story({args:{...d.input.args,minValue:0,maxValue:100}}),p=u.story({args:{...d.input.args,defaultValue:10,formatOptions:{style:`currency`,currency:`USD`}}}),m=u.story({args:{...d.input.args,defaultValue:.5,formatOptions:{style:`percent`}}}),h=u.story({args:{...d.input.args,defaultValue:10,formatOptions:{style:`unit`,unit:`mile-per-hour`}}}),g=u.story({args:{...d.input.args,variant:`floating`}}),_=u.story({args:{...d.input.args,isInvalid:!0,error:`Please enter a valid number`}}),v=u.story({args:{...d.input.args,isLoading:!0,loadingLabel:`Loading`}}),y=[`Primary`,`WithBounds`,`FormatAsCurrency`,`FormatAsPercent`,`FormatAsUnit`,`Floating`,`WithError`,`Loading`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    onChange: fn(),
    label: "Number input",
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    minValue: 0,
    maxValue: 100,
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    defaultValue: 10,
    formatOptions: {
      style: "currency",
      currency: "USD",
    },
  },
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    defaultValue: 0.5,
    formatOptions: {
      style: "percent",
    },
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    defaultValue: 10,
    formatOptions: {
      style: "unit",
      unit: "mile-per-hour",
    },
  },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    variant: "floating",
  },
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Please enter a valid number",
  },
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...v.input.parameters?.docs?.source}}}})))()}b();export{g as Floating,p as FormatAsCurrency,m as FormatAsPercent,h as FormatAsUnit,v as Loading,d as Primary,f as WithBounds,_ as WithError,y as __namedExportsOrder};