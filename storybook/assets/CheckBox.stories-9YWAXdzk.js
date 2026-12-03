import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{m as t,n,r,v as i}from"./iframe-CW8RFhQs.js";import{n as a,t as o}from"./CheckBox.component-0mnp-_AU.js";import{C as s,a as c,s as l,u,v as d}from"./helpers-DST35PLU.js";var f,p,m,h,g,_;function v(){return(v=e((()=>{n(),s(),i(),a(),f=r.meta({title:`Inputs/Selection/CheckBox`,component:o,parameters:{layout:`centered`,cssprops:{checkbox:t}},argTypes:{...c,...u,...d,...l,children:{...d.children,control:`text`,description:`Label rendered next to the checkbox`},error:{control:`text`,description:`Error message, shown when the checkbox is invalid.`,table:{category:`Helper Text`}},message:{control:`text`,table:{category:`Helper Text`}},isReadOnly:{table:{category:`State`,defaultValue:{summary:`false`}}},isRequired:{...c.isRequired,table:{...c.isRequired?.table,defaultValue:{summary:`false`}}},isInvalid:{...c.isInvalid,table:{...c.isInvalid?.table,defaultValue:{summary:`false`}}},isDisabled:{...c.isDisabled,table:{...c.isDisabled?.table,defaultValue:{summary:`false`}}},defaultSelected:{type:`boolean`,description:`Default selected state of the checkbox in an uncontrolled component.`},isSelected:{type:`boolean`,description:`Selected state of the checkbox in a controlled component.`},isIndeterminate:{type:`boolean`,description:`Indeterminate state of the checkbox. When true, the checkbox will always be displayed in an indeterminate state, regardless of the selected state.`,table:{defaultValue:{summary:`false`}}},onChange:{action:`onChange`,description:`Callback function that is called when the checkbox value changes.`,table:{category:`Events`}}}}),p=f.story({args:{children:`Checkbox Label`}}),m=f.story({args:{...p.input.args,isLoading:!0,loadingLabel:`Loading`}}),h=f.story({args:{...p.input.args,isIndeterminate:!0}}),g=f.story({args:{...p.input.args,isInvalid:!0,error:`You must accept the terms`}}),_=[`Primary`,`Loading`,`Indeterminate`,`WithError`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Checkbox Label",
  },
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isIndeterminate: true,
  },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "You must accept the terms",
  },
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{h as Indeterminate,m as Loading,p as Primary,g as WithError,_ as __namedExportsOrder};