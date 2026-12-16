import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,S as n,n as r,r as i,v as a,zt as o}from"./iframe-DUNBFU4O.js";import{n as s,t as c}from"./CheckBox.component-DZgDOG-b.js";var l,u,d,f,p,m,h;function g(){return(g=e((()=>{o(),r(),n(),s(),t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u=i.meta({title:`Inputs/Selection/CheckBox`,component:c,args:{onFocus:l(),onBlur:l(),onFocusChange:l()},parameters:{layout:`centered`,cssprops:{checkbox:a}},argTypes:{children:{control:`text`,description:`Label rendered next to the checkbox`},error:{control:`text`,description:`Error message, shown when the checkbox is invalid.`,table:{category:`Helper Text`}},message:{control:`text`,table:{category:`Helper Text`}},isReadOnly:{table:{category:`State`,defaultValue:{summary:`false`}}},isRequired:{table:{defaultValue:{summary:`false`}}},isInvalid:{table:{defaultValue:{summary:`false`}}},isDisabled:{table:{defaultValue:{summary:`false`}}},defaultSelected:{type:`boolean`,description:`Default selected state of the checkbox in an uncontrolled component.`},isSelected:{type:`boolean`,description:`Selected state of the checkbox in a controlled component.`},isIndeterminate:{type:`boolean`,description:`Indeterminate state of the checkbox. When true, the checkbox will always be displayed in an indeterminate state, regardless of the selected state.`,table:{defaultValue:{summary:`false`}}},onChange:{action:`onChange`,description:`Callback function that is called when the checkbox value changes.`,table:{category:`Events`}}}}),d=u.story({args:{children:`Checkbox Label`}}),f=u.story({args:{...d.input.args,isLoading:!0,loadingLabel:`Loading`}}),p=u.story({args:{...d.input.args,isIndeterminate:!0}}),m=u.story({args:{...d.input.args,isInvalid:!0,error:`You must accept the terms`}}),h=[`Primary`,`Loading`,`Indeterminate`,`WithError`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Checkbox Label",
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isIndeterminate: true,
  },
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "You must accept the terms",
  },
})`,...m.input.parameters?.docs?.source}}}})))()}g();export{p as Indeterminate,f as Loading,d as Primary,m as WithError,h as __namedExportsOrder};