import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,S as n,j as r,n as i,r as a}from"./iframe-ByPTNf3W.js";import{i as o,n as s,r as c,t as l}from"./Radio.component-Df0_9BlT.js";import{C as u,a as d,u as f,v as p}from"./helpers-tmyCuEzF.js";var m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{i(),u(),n(),s(),o(),m=t(),h=a.meta({title:`Inputs/Selection/RadioGroup`,parameters:{layout:`centered`,cssprops:{radio:r}},component:c,subcomponents:{Radio:l},argTypes:{...d,...f,...p,label:{control:`text`,table:{category:`Helper Text`}},error:{control:`text`,table:{category:`Helper Text`}},message:{control:`text`,table:{category:`Helper Text`}},children:{...p.children,description:"The `Radio` options in the group"},isReadOnly:{table:{category:`State`}},value:{description:`The value of the selected radio in a controlled component`,control:`select`,options:[`opt1`,`opt2`,`opt3`]},defaultValue:{description:`The value of the selected radio in an uncontrolled component`,control:`select`,options:[`opt1`,`opt2`,`opt3`]},orientation:{control:`select`,options:[`vertical`,`horizontal`],description:"Sets `aria-orientation` (and, in right-to-left locales, which way the left and right arrow keys move). It doesn't change the visual layout: the radios always stack vertically.",table:{defaultValue:{summary:`"vertical"`}}},onChange:{action:`onChange`,description:`Called with the selected radio's value when it changes`,table:{category:`Events`}}}}),g=h.story({render:e=>(0,m.jsxs)(c,{...e,children:[(0,m.jsx)(l,{value:`opt1`,children:`Option 1`},`1`),(0,m.jsx)(l,{value:`opt2`,children:`Option 2`},`2`),(0,m.jsx)(l,{value:`opt3`,children:`Option 3`},`3`)]}),args:{label:`Radio Group Label`}}),_=h.story({render:e=>(0,m.jsxs)(c,{...e,children:[(0,m.jsx)(l,{value:`opt1`,children:`Option 1`},`1`),(0,m.jsx)(l,{value:`opt2`,isDisabled:!0,children:`Option 2`},`2`),(0,m.jsx)(l,{value:`opt3`,children:`Option 3`},`3`)]}),args:{label:`Radio Group Label`}}),v=h.story({...g.input,args:{...g.input.args,defaultValue:`opt2`}}),y=h.story({...g.input,args:{...g.input.args,isInvalid:!0,error:`Please choose an option`}}),b=h.story({...g.input,args:{...g.input.args,isLoading:!0,loadingLabel:`Loading`}}),x=[`Primary`,`WithDisabledOptions`,`WithDefaultValue`,`WithError`,`Loading`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <RadioGroup {...args}>
      <Radio key="1" value="opt1">
        Option 1
      </Radio>
      <Radio key="2" value="opt2">
        Option 2
      </Radio>
      <Radio key="3" value="opt3">
        Option 3
      </Radio>
    </RadioGroup>
  ),
  args: {
    label: "Radio Group Label",
  },
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <RadioGroup {...args}>
      <Radio key="1" value="opt1">
        Option 1
      </Radio>
      <Radio key="2" value="opt2" isDisabled>
        Option 2
      </Radio>
      <Radio key="3" value="opt3">
        Option 3
      </Radio>
    </RadioGroup>
  ),
  args: {
    label: "Radio Group Label",
  },
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    defaultValue: "opt2",
  },
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Please choose an option",
  },
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...b.input.parameters?.docs?.source}}}})))()}S();export{b as Loading,g as Primary,v as WithDefaultValue,_ as WithDisabledOptions,y as WithError,x as __namedExportsOrder};