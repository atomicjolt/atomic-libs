import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{C as t,S as n,n as r,r as i}from"./iframe-FIEQ12dw.js";import{n as a,t as o}from"./TextInput.component--VZw8rAK.js";import{C as s,u as c,x as l}from"./helpers-B5OrYhd_.js";var u,d,f,p,m;function h(){return(h=e((()=>{r(),a(),s(),n(),u=i.meta({title:`Inputs/Text/TextInput`,component:o,parameters:{layout:`centered`,cssprops:{input:t}},argTypes:{...l,...c,type:{control:`select`,options:[`text`,`password`,`email`,`tel`,`url`,`search`],description:"Type of the input element. For numbers, use `NumberInput` instead.",table:{defaultValue:{summary:`"text"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},variant:{control:`select`,options:[`default`,`floating`],description:"Visual style of the input. `floating` shows the label inside the input, and moves it onto the top border once the input has a value or focus.",table:{defaultValue:{summary:`"default"`}}},minLength:{control:`number`,description:`Minimum number of characters the value must have`},maxLength:{control:`number`,description:`Maximum number of characters that can be entered`}}}),d=u.story({args:{label:`Text input label`}}),f=u.story({args:{...d.input.args,variant:`floating`}}),p=u.story({args:{...d.input.args,isLoading:!0,loadingLabel:`Loading`}}),m=[`Primary`,`Floating`,`Loading`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    label: "Text input label",
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    variant: "floating",
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...p.input.parameters?.docs?.source}}}})))()}h();export{f as Floating,p as Loading,d as Primary,m as __namedExportsOrder};