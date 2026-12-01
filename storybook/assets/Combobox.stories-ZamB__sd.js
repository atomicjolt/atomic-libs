import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{d as t,f as n,g as r,kt as i,lt as a,p as o}from"./iframe-CBLuKBTp.js";import{a as s,t as c}from"./Collection-CRdYvJda.js";import{n as l,t as u}from"./ComboBox.component-CWQr2xao.js";import{S as d,c as f,u as p,w as m}from"./helpers-BR_MiSuH.js";var h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{i(),m(),l(),s(),n(),h=a(),g={title:`Inputs/Selection/ComboBox`,component:u,parameters:{layout:`centered`,cssprops:{dropdown:t,input:o,listbox:r}},argTypes:{...f,autoFocus:d.autoFocus,...p,children:{control:!1},allowsCustomValue:{control:`boolean`,description:`Whether the ComboBox allows the user to enter a custom value. If true, the ComboBox will allow the user to enter a value that is not in the list of options. If false, the ComboBox will only allow the user to select from the list of options.`},defaultInputValue:{control:`text`,description:`The default value of the input field for an uncontrolled combobox`},inputValue:{control:`text`,description:`The value of the input field for a controlled combobox.`},defaultSelectedKey:{control:`select`,options:[`1`,`2`,`3`],description:`Key of the selected item for an uncontrolled component.`},selectedKey:{control:`select`,options:[`1`,`2`,`3`],description:`Key of the selected item for a controlled component.`},disabledKeys:{control:`multi-select`,options:[`1`,`2`,`3`],description:`Array of the disabled keys.`},menuTrigger:{control:`select`,options:[`manual`,`input`,`focus`],description:"Controls when the dropdown menu is shown. `manual` will only show the dropdown when the user clicks the button. `input` will show the dropdown when the input is focused & the user enters input. `focus` will show the dropdown when the input is focused"},icon:{table:{defaultValue:{summary:`"search"`}}},variant:{control:`select`,options:[`default`,`floating`],table:{defaultValue:{summary:`"default"`}}},size:{table:{defaultValue:{summary:`"medium"`}}},maxHeight:{table:{defaultValue:{summary:`300`}}},dropdownPlacement:{table:{defaultValue:{summary:`"bottom start"`}}}}},_={args:{label:`Combobox label`,menuTrigger:`focus`,children:[(0,h.jsx)(c,{id:`1`,children:`Option 1`},`1`),(0,h.jsx)(c,{id:`2`,children:`Option 2`},`2`),(0,h.jsx)(c,{id:`3`,children:`Option 3`},`3`)]}},v={args:{..._.args,variant:`floating`}},y={args:{..._.args,isLoading:!0,loadingLabel:`Loading`}},b={args:{..._.args,prefixIcon:`search`,icon:`arrow_drop_down`,size:`large`}},x={args:{..._.args,children:[(0,h.jsx)(c,{id:`1`,children:`Option 1`},`1`),(0,h.jsx)(c,{id:`2`,children:`Option 2`},`2`),(0,h.jsx)(c,{id:`3`,children:`Option 3`},`3`),(0,h.jsx)(c,{id:`4`,children:`Option 4`},`4`),(0,h.jsx)(c,{id:`5`,children:`Option 5`},`5`),(0,h.jsx)(c,{id:`6`,children:`Option 6`},`6`),(0,h.jsx)(c,{id:`7`,children:`Option 7`},`7`),(0,h.jsx)(c,{id:`8`,children:`Option 8`},`8`),(0,h.jsx)(c,{id:`9`,children:`Option 9`},`9`),(0,h.jsx)(c,{id:`10`,children:`Option 10`},`10`),(0,h.jsx)(c,{id:`11`,children:`Option 11`},`11`),(0,h.jsx)(c,{id:`12`,children:`Option 12`},`12`),(0,h.jsx)(c,{id:`13`,children:`Option 13`},`13`),(0,h.jsx)(c,{id:`14`,children:`Option 14`},`14`),(0,h.jsx)(c,{id:`15`,children:`Option 15`},`15`),(0,h.jsx)(c,{id:`16`,children:`Option 16`},`16`),(0,h.jsx)(c,{id:`17`,children:`Option 17`},`17`),(0,h.jsx)(c,{id:`18`,children:`Option 18`},`18`),(0,h.jsx)(c,{id:`19`,children:`Option 19`},`19`),(0,h.jsx)(c,{id:`20`,children:`Option 20`},`20`)]}},S=[{id:1,name:`Aerospace`},{id:2,name:`Mechanical`},{id:3,name:`Civil`}],C={render:e=>(0,h.jsx)(u,{...e,items:S,children:e=>(0,h.jsx)(c,{children:e.name})}),args:{label:`Pick an engineering major`,menuTrigger:`focus`},parameters:{docs:{source:{language:`jsx`,code:`
const options = [
  { id: 1, name: "Aerospace" },
  { id: 2, name: "Mechanical" },
  { id: 3, name: "Civil" },
];

<ComboBox label="Pick an engineering major" menuTrigger="focus" items={options}>
  {(item) => <Item>{item.name}</Item>}
</ComboBox>
        `}}}},w={args:{..._.args,allowsCustomValue:!0,message:`Pick an option or type your own`}},T={args:{..._.args,isInvalid:!0,error:`Please select an option`}},E=[`Primary`,`Floating`,`Loading`,`PrefixIcon`,`ScrollingDropdown`,`DynamicCollection`,`AllowsCustomValue`,`Invalid`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Combobox label",
    menuTrigger: "focus",
    children: [<Item key="1" id="1">
        Option 1
      </Item>, <Item key="2" id="2">
        Option 2
      </Item>, <Item key="3" id="3">
        Option 3
      </Item>]
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "floating"
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isLoading: true,
    loadingLabel: "Loading"
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    prefixIcon: "search",
    icon: "arrow_drop_down",
    size: "large"
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: [<Item key="1" id="1">
        Option 1
      </Item>, <Item key="2" id="2">
        Option 2
      </Item>, <Item key="3" id="3">
        Option 3
      </Item>, <Item key="4" id="4">
        Option 4
      </Item>, <Item key="5" id="5">
        Option 5
      </Item>, <Item key="6" id="6">
        Option 6
      </Item>, <Item key="7" id="7">
        Option 7
      </Item>, <Item key="8" id="8">
        Option 8
      </Item>, <Item key="9" id="9">
        Option 9
      </Item>, <Item key="10" id="10">
        Option 10
      </Item>, <Item key="11" id="11">
        Option 11
      </Item>, <Item key="12" id="12">
        Option 12
      </Item>, <Item key="13" id="13">
        Option 13
      </Item>, <Item key="14" id="14">
        Option 14
      </Item>, <Item key="15" id="15">
        Option 15
      </Item>, <Item key="16" id="16">
        Option 16
      </Item>, <Item key="17" id="17">
        Option 17
      </Item>, <Item key="18" id="18">
        Option 18
      </Item>, <Item key="19" id="19">
        Option 19
      </Item>, <Item key="20" id="20">
        Option 20
      </Item>]
  }
}`,...x.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <ComboBox {...args} items={engineeringMajors}>
      {item => <Item>{(item as (typeof engineeringMajors)[number]).name}</Item>}
    </ComboBox>,
  args: {
    label: "Pick an engineering major",
    menuTrigger: "focus"
  },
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
        \`
      }
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    allowsCustomValue: true,
    message: "Pick an option or type your own"
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isInvalid: true,
    error: "Please select an option"
  }
}`,...T.parameters?.docs?.source}}}})))()}D();export{w as AllowsCustomValue,C as DynamicCollection,v as Floating,T as Invalid,y as Loading,b as PrefixIcon,_ as Primary,x as ScrollingDropdown,E as __namedExportsOrder,g as default};