import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{c as t,f as n}from"./iframe-CBLuKBTp.js";import{n as r,t as i}from"./CheckBox.component-Cjz_E4e0.js";import{a,s as o,u as s,w as c,y as l}from"./helpers-BR_MiSuH.js";var u,d,f,p,m,h;function g(){return(g=e((()=>{c(),n(),r(),u={title:`Inputs/Selection/CheckBox`,component:i,parameters:{layout:`centered`,cssprops:{checkbox:t}},argTypes:{...a,...s,...l,...o,children:{...l.children,control:`text`,description:`Label rendered next to the checkbox`},error:{control:`text`,description:`Error message, shown when the checkbox is invalid.`,table:{category:`Helper Text`}},message:{control:`text`,table:{category:`Helper Text`}},isReadOnly:{table:{category:`State`,defaultValue:{summary:`false`}}},isRequired:{...a.isRequired,table:{...a.isRequired?.table,defaultValue:{summary:`false`}}},isInvalid:{...a.isInvalid,table:{...a.isInvalid?.table,defaultValue:{summary:`false`}}},isDisabled:{...a.isDisabled,table:{...a.isDisabled?.table,defaultValue:{summary:`false`}}},defaultSelected:{type:`boolean`,description:`Default selected state of the checkbox in an uncontrolled component.`},isSelected:{type:`boolean`,description:`Selected state of the checkbox in a controlled component.`},isIndeterminate:{type:`boolean`,description:`Indeterminate state of the checkbox. When true, the checkbox will always be displayed in an indeterminate state, regardless of the selected state.`,table:{defaultValue:{summary:`false`}}},onChange:{action:`onChange`,description:`Callback function that is called when the checkbox value changes.`,table:{category:`Events`}}}},d={args:{children:`Checkbox Label`}},f={args:{...d.args,isLoading:!0,loadingLabel:`Loading`}},p={args:{...d.args,isIndeterminate:!0}},m={args:{...d.args,isInvalid:!0,error:`You must accept the terms`}},h=[`Primary`,`Loading`,`Indeterminate`,`WithError`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Checkbox Label"
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isLoading: true,
    loadingLabel: "Loading"
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isIndeterminate: true
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isInvalid: true,
    error: "You must accept the terms"
  }
}`,...m.parameters?.docs?.source}}}})))()}g();export{p as Indeterminate,f as Loading,d as Primary,m as WithError,h as __namedExportsOrder,u as default};