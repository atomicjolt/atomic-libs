import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{C as t,S as n,n as r,r as i}from"./iframe-DUNBFU4O.js";import{n as a,t as o}from"./TextInput.component-C6qTSmRU.js";var s,c,l,u,d;function f(){return(f=e((()=>{r(),a(),n(),s=i.meta({title:`Inputs/Text/TextInput`,component:o,parameters:{layout:`centered`,cssprops:{input:t}},argTypes:{type:{control:`select`,options:[`text`,`password`,`email`,`tel`,`url`,`search`],description:"Type of the input element. For numbers, use `NumberInput` instead.",table:{defaultValue:{summary:`"text"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},variant:{control:`select`,options:[`default`,`floating`],description:"Visual style of the input. `floating` shows the label inside the input, and moves it onto the top border once the input has a value or focus.",table:{defaultValue:{summary:`"default"`}}},minLength:{control:`number`,description:`Minimum number of characters the value must have`},maxLength:{control:`number`,description:`Maximum number of characters that can be entered`}}}),c=s.story({args:{label:`Text input label`}}),l=s.story({args:{...c.input.args,variant:`floating`}}),u=s.story({args:{...c.input.args,isLoading:!0,loadingLabel:`Loading`}}),d=[`Primary`,`Floating`,`Loading`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    label: "Text input label",
  },
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    variant: "floating",
  },
})`,...l.input.parameters?.docs?.source}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...u.input.parameters?.docs?.source}}}})))()}f();export{l as Floating,u as Loading,c as Primary,d as __namedExportsOrder};