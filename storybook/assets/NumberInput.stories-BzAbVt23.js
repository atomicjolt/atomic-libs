import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ot as t,kt as n,n as r,r as i,v as a,y as o}from"./iframe-C6lAKzM7.js";import{n as s,t as c}from"./NumberInput.component-DEBobGk-.js";import{C as l,u,x as d}from"./helpers-CFTmSY9M.js";var f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{t(),r(),s(),l(),a(),n(),{fn:f}=__STORYBOOK_MODULE_TEST__,p=i.meta({title:`Inputs/Text/NumberInput`,component:c,parameters:{layout:`centered`,cssprops:{input:o}},argTypes:{...d,...u,variant:{options:[`default`,`floating`],description:`Variant of the input`,table:{defaultValue:{summary:`"default"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},formatOptions:{control:`object`,description:`Options for formatting the number`},minValue:{control:`number`,description:`Minimum value allowed`},maxValue:{control:`number`,description:`Maximum value allowed`},defaultValue:{control:`number`,description:`Initial value of the input when uncontrolled`},step:{control:`number`,description:`Amount the value changes by when using the increment and decrement buttons or arrow keys`},onChange:{description:`Called with the new number when the value changes`,table:{category:`Events`}}}}),m=p.story({args:{onChange:f(),label:`Number input`}}),h=p.story({args:{...m.input.args,minValue:0,maxValue:100}}),g=p.story({args:{...m.input.args,defaultValue:10,formatOptions:{style:`currency`,currency:`USD`}}}),_=p.story({args:{...m.input.args,defaultValue:.5,formatOptions:{style:`percent`}}}),v=p.story({args:{...m.input.args,defaultValue:10,formatOptions:{style:`unit`,unit:`mile-per-hour`}}}),y=p.story({args:{...m.input.args,variant:`floating`}}),b=p.story({args:{...m.input.args,isInvalid:!0,error:`Please enter a valid number`}}),x=p.story({args:{...m.input.args,isLoading:!0,loadingLabel:`Loading`}}),S=[`Primary`,`WithBounds`,`FormatAsCurrency`,`FormatAsPercent`,`FormatAsUnit`,`Floating`,`WithError`,`Loading`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    onChange: fn(),
    label: "Number input",
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    minValue: 0,
    maxValue: 100,
  },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    defaultValue: 10,
    formatOptions: {
      style: "currency",
      currency: "USD",
    },
  },
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    defaultValue: 0.5,
    formatOptions: {
      style: "percent",
    },
  },
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    defaultValue: 10,
    formatOptions: {
      style: "unit",
      unit: "mile-per-hour",
    },
  },
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    variant: "floating",
  },
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Please enter a valid number",
  },
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...x.input.parameters?.docs?.source}}}})))()}C();export{y as Floating,g as FormatAsCurrency,_ as FormatAsPercent,v as FormatAsUnit,x as Loading,m as Primary,h as WithBounds,b as WithError,S as __namedExportsOrder};