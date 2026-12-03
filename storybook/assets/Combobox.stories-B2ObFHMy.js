import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as t,S as n,_ as r,dt as i,n as a,r as o,v as s,y as c}from"./iframe-Dr8HJHax.js";import{a as l,t as u}from"./Collection-DUz5gHga.js";import{n as d,t as f}from"./ComboBox.component-DSBNpOpV.js";import{C as p,c as m,u as h,x as g}from"./helpers-Bw3aO825.js";var _,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{a(),t(),p(),d(),l(),s(),_=i(),v=o.meta({title:`Inputs/Selection/ComboBox`,component:f,parameters:{layout:`centered`,cssprops:{dropdown:r,input:c,listbox:n}},args:{children:void 0},argTypes:{...m,autoFocus:g.autoFocus,...h,children:{control:!1},allowsCustomValue:{control:`boolean`,description:`Whether the ComboBox allows the user to enter a custom value. If true, the ComboBox will allow the user to enter a value that is not in the list of options. If false, the ComboBox will only allow the user to select from the list of options.`},defaultInputValue:{control:`text`,description:`The default value of the input field for an uncontrolled combobox`},inputValue:{control:`text`,description:`The value of the input field for a controlled combobox.`},defaultSelectedKey:{control:`select`,options:[`1`,`2`,`3`],description:`Key of the selected item for an uncontrolled component.`},selectedKey:{control:`select`,options:[`1`,`2`,`3`],description:`Key of the selected item for a controlled component.`},disabledKeys:{control:`multi-select`,options:[`1`,`2`,`3`],description:`Array of the disabled keys.`},menuTrigger:{control:`select`,options:[`manual`,`input`,`focus`],description:"Controls when the dropdown menu is shown. `manual` will only show the dropdown when the user clicks the button. `input` will show the dropdown when the input is focused & the user enters input. `focus` will show the dropdown when the input is focused"},icon:{table:{defaultValue:{summary:`"search"`}}},variant:{control:`select`,options:[`default`,`floating`],table:{defaultValue:{summary:`"default"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},maxHeight:{table:{defaultValue:{summary:`300`}}},dropdownPlacement:{table:{defaultValue:{summary:`"bottom start"`}}}}}),y=v.story({args:{label:`Combobox label`,menuTrigger:`focus`},render:e=>(0,_.jsxs)(f,{...e,children:[(0,_.jsx)(u,{id:`1`,children:`Option 1`},`1`),(0,_.jsx)(u,{id:`2`,children:`Option 2`},`2`),(0,_.jsx)(u,{id:`3`,children:`Option 3`},`3`)]})}),b=v.story({...y.input,args:{...y.input.args,variant:`floating`}}),x=v.story({...y.input,args:{...y.input.args,isLoading:!0,loadingLabel:`Loading`}}),S=v.story({...y.input,args:{...y.input.args,prefixIcon:`search`,icon:`arrow_drop_down`,size:`large`}}),C=v.story({args:{...y.input.args},render:e=>(0,_.jsxs)(f,{...e,children:[(0,_.jsx)(u,{id:`1`,children:`Option 1`},`1`),(0,_.jsx)(u,{id:`2`,children:`Option 2`},`2`),(0,_.jsx)(u,{id:`3`,children:`Option 3`},`3`),(0,_.jsx)(u,{id:`4`,children:`Option 4`},`4`),(0,_.jsx)(u,{id:`5`,children:`Option 5`},`5`),(0,_.jsx)(u,{id:`6`,children:`Option 6`},`6`),(0,_.jsx)(u,{id:`7`,children:`Option 7`},`7`),(0,_.jsx)(u,{id:`8`,children:`Option 8`},`8`),(0,_.jsx)(u,{id:`9`,children:`Option 9`},`9`),(0,_.jsx)(u,{id:`10`,children:`Option 10`},`10`),(0,_.jsx)(u,{id:`11`,children:`Option 11`},`11`),(0,_.jsx)(u,{id:`12`,children:`Option 12`},`12`),(0,_.jsx)(u,{id:`13`,children:`Option 13`},`13`),(0,_.jsx)(u,{id:`14`,children:`Option 14`},`14`),(0,_.jsx)(u,{id:`15`,children:`Option 15`},`15`),(0,_.jsx)(u,{id:`16`,children:`Option 16`},`16`),(0,_.jsx)(u,{id:`17`,children:`Option 17`},`17`),(0,_.jsx)(u,{id:`18`,children:`Option 18`},`18`),(0,_.jsx)(u,{id:`19`,children:`Option 19`},`19`),(0,_.jsx)(u,{id:`20`,children:`Option 20`},`20`)]})}),w=[{id:1,name:`Aerospace`},{id:2,name:`Mechanical`},{id:3,name:`Civil`}],T=v.story({args:{label:`Pick an engineering major`,menuTrigger:`focus`,items:w},render:e=>(0,_.jsx)(f,{...e,children:e=>(0,_.jsx)(u,{children:e.name})}),parameters:{docs:{source:{language:`jsx`,code:`
const options = [
  { id: 1, name: "Aerospace" },
  { id: 2, name: "Mechanical" },
  { id: 3, name: "Civil" },
];

<ComboBox label="Pick an engineering major" menuTrigger="focus" items={options}>
  {(item) => <Item>{item.name}</Item>}
</ComboBox>
        `}}}}),E=v.story({...y.input,args:{...y.input.args,allowsCustomValue:!0,message:`Pick an option or type your own`}}),D=v.story({...y.input,args:{...y.input.args,isInvalid:!0,error:`Please select an option`}}),O=[`Primary`,`Floating`,`Loading`,`PrefixIcon`,`ScrollingDropdown`,`DynamicCollection`,`AllowsCustomValue`,`Invalid`],y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    label: "Combobox label",
    menuTrigger: "focus",
  },
  render: (args) => (
    <ComboBox {...args}>
      <Item key="1" id="1">
        Option 1
      </Item>
      <Item key="2" id="2">
        Option 2
      </Item>
      <Item key="3" id="3">
        Option 3
      </Item>
    </ComboBox>
  ),
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    variant: "floating",
  },
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    prefixIcon: "search",
    icon: "arrow_drop_down",
    size: "large",
  },
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
  },
  render: (args) => (
    <ComboBox {...args}>
      <Item key="1" id="1">
        Option 1
      </Item>
      <Item key="2" id="2">
        Option 2
      </Item>
      <Item key="3" id="3">
        Option 3
      </Item>
      <Item key="4" id="4">
        Option 4
      </Item>
      <Item key="5" id="5">
        Option 5
      </Item>
      <Item key="6" id="6">
        Option 6
      </Item>
      <Item key="7" id="7">
        Option 7
      </Item>
      <Item key="8" id="8">
        Option 8
      </Item>
      <Item key="9" id="9">
        Option 9
      </Item>
      <Item key="10" id="10">
        Option 10
      </Item>
      <Item key="11" id="11">
        Option 11
      </Item>
      <Item key="12" id="12">
        Option 12
      </Item>
      <Item key="13" id="13">
        Option 13
      </Item>
      <Item key="14" id="14">
        Option 14
      </Item>
      <Item key="15" id="15">
        Option 15
      </Item>
      <Item key="16" id="16">
        Option 16
      </Item>
      <Item key="17" id="17">
        Option 17
      </Item>
      <Item key="18" id="18">
        Option 18
      </Item>
      <Item key="19" id="19">
        Option 19
      </Item>
      <Item key="20" id="20">
        Option 20
      </Item>
    </ComboBox>
  ),
})`,...C.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    allowsCustomValue: true,
    message: "Pick an option or type your own",
  },
})`,...E.input.parameters?.docs?.source}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Please select an option",
  },
})`,...D.input.parameters?.docs?.source}}}})))()}k();export{E as AllowsCustomValue,T as DynamicCollection,b as Floating,D as Invalid,x as Loading,S as PrefixIcon,y as Primary,C as ScrollingDropdown,O as __namedExportsOrder};