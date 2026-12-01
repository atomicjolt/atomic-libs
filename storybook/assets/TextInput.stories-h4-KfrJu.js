import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{f as t,p as n}from"./iframe-CBLuKBTp.js";import{n as r,t as i}from"./TextInput.component-TgJpWkKQ.js";import{S as a,u as o,w as s}from"./helpers-BR_MiSuH.js";var c,l,u,d,f;function p(){return(p=e((()=>{r(),s(),t(),c={title:`Inputs/Text/TextInput`,component:i,parameters:{layout:`centered`,cssprops:{input:n}},argTypes:{...a,...o,type:{control:`select`,options:[`text`,`password`,`email`,`tel`,`url`,`search`],description:"Type of the input element. For numbers, use `NumberInput` instead.",table:{defaultValue:{summary:`"text"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},variant:{control:`select`,options:[`default`,`floating`],description:"Visual style of the input. `floating` shows the label inside the input, and moves it onto the top border once the input has a value or focus.",table:{defaultValue:{summary:`"default"`}}},minLength:{control:`number`,description:`Minimum number of characters the value must have`},maxLength:{control:`number`,description:`Maximum number of characters that can be entered`}}},l={args:{label:`Text input label`}},u={args:{...l.args,variant:`floating`}},d={args:{...l.args,isLoading:!0,loadingLabel:`Loading`}},f=[`Primary`,`Floating`,`Loading`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Text input label"
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "floating"
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isLoading: true,
    loadingLabel: "Loading"
  }
}`,...d.parameters?.docs?.source}}}})))()}p();export{u as Floating,d as Loading,l as Primary,f as __namedExportsOrder,c as default};