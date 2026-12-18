import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,C as n,S as r,n as i,r as a,zt as o}from"./iframe-CAYbBX0I.js";import{n as s,t as c}from"./SearchInput.component-Bvb3k0rE.js";var l,u,d,f,p;function m(){return(m=e((()=>{o(),i(),s(),r(),t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u=a.meta({title:`Inputs/Text/SearchInput`,component:c,parameters:{layout:`centered`,cssprops:{input:n}},argTypes:{size:{table:{defaultValue:{summary:`"medium"`}}},onSubmit:{control:!1,description:`Called with the current value when the user presses Enter or the search button`,table:{category:`Events`}},onChange:{control:!1,description:`Called with the new value when the text changes`,table:{category:`Events`}}}}),d=u.story({args:{label:`Search input label`,onChange:l(),onSubmit:l()}}),f=u.story({args:{...d.input.args,isLoading:!0,loadingLabel:`Loading`}}),p=[`Primary`,`Loading`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    label: "Search input label",
    onChange: fn(),
    onSubmit: fn(),
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{f as Loading,d as Primary,p as __namedExportsOrder};