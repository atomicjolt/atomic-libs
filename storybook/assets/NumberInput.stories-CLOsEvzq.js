import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{f as t,p as n}from"./iframe-CiBAhhf8.js";import{n as r,t as i}from"./NumberInput.component-DCaV16PW.js";import{S as a,u as o,w as s}from"./helpers-D6SWD13x.js";var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{r(),s(),t(),{fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Inputs/Text/NumberInput`,component:i,parameters:{layout:`centered`,cssprops:{input:n}},argTypes:{...a,...o,variant:{options:[`default`,`floating`],description:`Variant of the input`,table:{defaultValue:{summary:`"default"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},formatOptions:{control:`object`,description:`Options for formatting the number`},minValue:{control:`number`,description:`Minimum value allowed`},maxValue:{control:`number`,description:`Maximum value allowed`},defaultValue:{control:`number`,description:`Initial value of the input when uncontrolled`},step:{control:`number`,description:`Amount the value changes by when using the increment and decrement buttons or arrow keys`},onChange:{description:`Called with the new number when the value changes`,table:{category:`Events`}}}},u={args:{onChange:c(),label:`Number input`}},d={args:{...u.args,minValue:0,maxValue:100}},f={args:{...u.args,defaultValue:10,formatOptions:{style:`currency`,currency:`USD`}}},p={args:{...u.args,defaultValue:.5,formatOptions:{style:`percent`}}},m={args:{...u.args,defaultValue:10,formatOptions:{style:`unit`,unit:`mile-per-hour`}}},h={args:{...u.args,variant:`floating`}},g={args:{...u.args,isInvalid:!0,error:`Please enter a valid number`}},_={args:{...u.args,isLoading:!0,loadingLabel:`Loading`}},v=[`Primary`,`WithBounds`,`FormatAsCurrency`,`FormatAsPercent`,`FormatAsUnit`,`Floating`,`WithError`,`Loading`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    onChange: fn(),
    label: "Number input"
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    minValue: 0,
    maxValue: 100
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultValue: 10,
    formatOptions: {
      style: "currency",
      currency: "USD"
    }
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultValue: 0.5,
    formatOptions: {
      style: "percent"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultValue: 10,
    formatOptions: {
      style: "unit",
      unit: "mile-per-hour"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "floating"
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isInvalid: true,
    error: "Please enter a valid number"
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isLoading: true,
    loadingLabel: "Loading"
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{h as Floating,f as FormatAsCurrency,p as FormatAsPercent,m as FormatAsUnit,_ as Loading,u as Primary,d as WithBounds,g as WithError,v as __namedExportsOrder,l as default};