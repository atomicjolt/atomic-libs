import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,r as n,v as r,y as i}from"./iframe-Dr8HJHax.js";import{n as a,t as o}from"./TextInput.component-nAgbAXDY.js";import{C as s,u as c,x as l}from"./helpers-Bw3aO825.js";var u,d,f,p,m;function h(){return(h=e((()=>{t(),a(),s(),r(),u=n.meta({title:`Inputs/Text/TextInput`,component:o,parameters:{layout:`centered`,cssprops:{input:i}},argTypes:{...l,...c,type:{control:`select`,options:[`text`,`password`,`email`,`tel`,`url`,`search`],description:"Type of the input element. For numbers, use `NumberInput` instead.",table:{defaultValue:{summary:`"text"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},variant:{control:`select`,options:[`default`,`floating`],description:"Visual style of the input. `floating` shows the label inside the input, and moves it onto the top border once the input has a value or focus.",table:{defaultValue:{summary:`"default"`}}},minLength:{control:`number`,description:`Minimum number of characters the value must have`},maxLength:{control:`number`,description:`Maximum number of characters that can be entered`}}}),d=u.story({args:{label:`Text input label`}}),f=u.story({args:{...d.input.args,variant:`floating`}}),p=u.story({args:{...d.input.args,isLoading:!0,loadingLabel:`Loading`}}),m=[`Primary`,`Floating`,`Loading`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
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