import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{C as t,E as n,Rt as r,S as i,St as a,n as o,r as s,x as c}from"./iframe-CAYbBX0I.js";import{a as l,t as u}from"./Collection-zV8mELhA.js";import{n as d,t as f}from"./ComboBox.component-CO6sgRew.js";var p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{o(),r(),d(),l(),i(),p=a(),m=s.meta({title:`Inputs/Selection/ComboBox`,component:f,subcomponents:{Item:u},parameters:{layout:`centered`,cssprops:{dropdown:c,input:t,listbox:n}},args:{children:void 0},argTypes:{children:{control:!1},allowsCustomValue:{control:`boolean`,description:`Whether the ComboBox allows the user to enter a custom value. If true, the ComboBox will allow the user to enter a value that is not in the list of options. If false, the ComboBox will only allow the user to select from the list of options.`},defaultInputValue:{control:`text`,description:`The default value of the input field for an uncontrolled combobox`},inputValue:{control:`text`,description:`The value of the input field for a controlled combobox.`},defaultSelectedKey:{control:`select`,options:[`1`,`2`,`3`],description:`Key of the selected item for an uncontrolled component.`},selectedKey:{control:`select`,options:[`1`,`2`,`3`],description:`Key of the selected item for a controlled component.`},disabledKeys:{control:`multi-select`,options:[`1`,`2`,`3`],description:`Array of the disabled keys.`},menuTrigger:{control:`select`,options:[`manual`,`input`,`focus`],description:"Controls when the dropdown menu is shown. `manual` will only show the dropdown when the user clicks the button. `input` will show the dropdown when the input is focused & the user enters input. `focus` will show the dropdown when the input is focused"},icon:{table:{defaultValue:{summary:`"search"`}}},variant:{control:`select`,options:[`default`,`floating`],table:{defaultValue:{summary:`"default"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},maxHeight:{table:{defaultValue:{summary:`300`}}},dropdownPlacement:{table:{defaultValue:{summary:`"bottom start"`}}}}}),h=m.story({args:{label:`Combobox label`,menuTrigger:`focus`},render:e=>(0,p.jsxs)(f,{...e,children:[(0,p.jsx)(u,{id:`1`,children:`Option 1`}),(0,p.jsx)(u,{id:`2`,children:`Option 2`}),(0,p.jsx)(u,{id:`3`,children:`Option 3`})]})}),g=m.story({...h.input,args:{...h.input.args,variant:`floating`}}),_=m.story({...h.input,args:{...h.input.args,isLoading:!0,loadingLabel:`Loading`}}),v=m.story({...h.input,args:{...h.input.args,prefixIcon:`search`,icon:`arrow_drop_down`,size:`large`}}),y=m.story({args:{...h.input.args},render:e=>(0,p.jsxs)(f,{...e,children:[(0,p.jsx)(u,{id:`1`,children:`Option 1`}),(0,p.jsx)(u,{id:`2`,children:`Option 2`}),(0,p.jsx)(u,{id:`3`,children:`Option 3`}),(0,p.jsx)(u,{id:`4`,children:`Option 4`}),(0,p.jsx)(u,{id:`5`,children:`Option 5`}),(0,p.jsx)(u,{id:`6`,children:`Option 6`}),(0,p.jsx)(u,{id:`7`,children:`Option 7`}),(0,p.jsx)(u,{id:`8`,children:`Option 8`}),(0,p.jsx)(u,{id:`9`,children:`Option 9`}),(0,p.jsx)(u,{id:`10`,children:`Option 10`}),(0,p.jsx)(u,{id:`11`,children:`Option 11`}),(0,p.jsx)(u,{id:`12`,children:`Option 12`}),(0,p.jsx)(u,{id:`13`,children:`Option 13`}),(0,p.jsx)(u,{id:`14`,children:`Option 14`}),(0,p.jsx)(u,{id:`15`,children:`Option 15`}),(0,p.jsx)(u,{id:`16`,children:`Option 16`}),(0,p.jsx)(u,{id:`17`,children:`Option 17`}),(0,p.jsx)(u,{id:`18`,children:`Option 18`}),(0,p.jsx)(u,{id:`19`,children:`Option 19`}),(0,p.jsx)(u,{id:`20`,children:`Option 20`})]})}),b=[{id:1,name:`Aerospace`},{id:2,name:`Mechanical`},{id:3,name:`Civil`}],x=m.story({args:{label:`Pick an engineering major`,menuTrigger:`focus`,items:b},render:e=>(0,p.jsx)(f,{...e,children:e=>(0,p.jsx)(u,{children:e.name})}),parameters:{docs:{source:{language:`jsx`,code:`
const options = [
  { id: 1, name: "Aerospace" },
  { id: 2, name: "Mechanical" },
  { id: 3, name: "Civil" },
];

<ComboBox label="Pick an engineering major" menuTrigger="focus" items={options}>
  {(item) => <Item>{item.name}</Item>}
</ComboBox>
        `}}}}),S=m.story({...h.input,args:{...h.input.args,allowsCustomValue:!0,message:`Pick an option or type your own`}}),C=m.story({...h.input,args:{...h.input.args,isInvalid:!0,error:`Please select an option`}}),w=[`Primary`,`Floating`,`Loading`,`PrefixIcon`,`ScrollingDropdown`,`DynamicCollection`,`AllowsCustomValue`,`Invalid`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    label: "Combobox label",
    menuTrigger: "focus",
  },
  render: (args) => (
    <ComboBox {...args}>
      <Item id="1">Option 1</Item>
      <Item id="2">Option 2</Item>
      <Item id="3">Option 3</Item>
    </ComboBox>
  ),
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    variant: "floating",
  },
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    prefixIcon: "search",
    icon: "arrow_drop_down",
    size: "large",
  },
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
  },
  render: (args) => (
    <ComboBox {...args}>
      <Item id="1">Option 1</Item>
      <Item id="2">Option 2</Item>
      <Item id="3">Option 3</Item>
      <Item id="4">Option 4</Item>
      <Item id="5">Option 5</Item>
      <Item id="6">Option 6</Item>
      <Item id="7">Option 7</Item>
      <Item id="8">Option 8</Item>
      <Item id="9">Option 9</Item>
      <Item id="10">Option 10</Item>
      <Item id="11">Option 11</Item>
      <Item id="12">Option 12</Item>
      <Item id="13">Option 13</Item>
      <Item id="14">Option 14</Item>
      <Item id="15">Option 15</Item>
      <Item id="16">Option 16</Item>
      <Item id="17">Option 17</Item>
      <Item id="18">Option 18</Item>
      <Item id="19">Option 19</Item>
      <Item id="20">Option 20</Item>
    </ComboBox>
  ),
})`,...y.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    label: "Pick an engineering major",
    menuTrigger: "focus",
    items: engineeringMajors,
  },
  render: (args) => (
    <ComboBox {...args}>
      {(item) => <Item>{(item as { name: string }).name}</Item>}
    </ComboBox>
  ),
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: \`
const options = [
  { id: 1, name: "Aerospace" },
  { id: 2, name: "Mechanical" },
  { id: 3, name: "Civil" },
];

<ComboBox label="Pick an engineering major" menuTrigger="focus" items={options}>
  {(item) => <Item>{item.name}</Item>}
</ComboBox>
        \`,
      },
    },
  },
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    allowsCustomValue: true,
    message: "Pick an option or type your own",
  },
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Please select an option",
  },
})`,...C.input.parameters?.docs?.source}}}})))()}T();export{S as AllowsCustomValue,x as DynamicCollection,g as Floating,C as Invalid,_ as Loading,v as PrefixIcon,h as Primary,y as ScrollingDropdown,w as __namedExportsOrder};